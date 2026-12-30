(function () {
  var data = {};
  var mount = document.getElementById('mount');
  var msg = document.getElementById('msg');
  function show(text, ok) { msg.textContent = text; msg.className = 'message ' + (ok ? 'ok' : 'err'); }
  function collect() {
    document.querySelectorAll('[data-field]').forEach(function (input) {
      data[input.getAttribute('data-field')] = input.value;
    });
    data.bodyHtml = document.getElementById('bodyEditor').innerHTML;
    document.getElementById('signatureColorHex').textContent = data.signatureColor || '';
    return data;
  }
  function fill() {
    document.querySelectorAll('[data-field]').forEach(function (input) {
      input.value = data[input.getAttribute('data-field')] || '';
    });
    document.getElementById('bodyEditor').innerHTML = data.bodyHtml || '';
    document.getElementById('signatureColorHex').textContent = data.signatureColor || '';
    window.renderLetter(data, mount);
  }
  window.loadLetter().then(function (d) { data = d; fill(); })
    .catch(function () { show('Data load nahi ho saka.', false); });

  document.querySelectorAll('[data-field]').forEach(function (input) {
    input.addEventListener('input', function () { window.renderLetter(collect(), mount); });
  });
  var editor = document.getElementById('bodyEditor');
  document.execCommand('styleWithCSS', false, true);
  function applyCmd(cmd, val) { editor.focus(); document.execCommand(cmd, false, val || null); window.renderLetter(collect(), mount); }
  document.getElementById('blockSel').addEventListener('change', function () { if (this.value) applyCmd('formatBlock', this.value); this.value = ''; });
  document.getElementById('fontSel').addEventListener('change', function () { if (this.value) applyCmd('fontName', this.value); this.value = ''; });
  document.getElementById('foreColor').addEventListener('input', function () { applyCmd('foreColor', this.value); });
  document.getElementById('backColor').addEventListener('input', function () { applyCmd('hiliteColor', this.value); });
  document.getElementById('quoteBtn').addEventListener('click', function () { applyCmd('formatBlock', 'BLOCKQUOTE'); });
  document.getElementById('linkBtn').addEventListener('click', function () {
    var url = prompt('Link likhein (https://...)'); if (url) applyCmd('createLink', url);
  });
  document.getElementById('tableBtn').addEventListener('click', function () {
    var rows = parseInt(prompt('Kitni rows?', '3'), 10) || 0;
    var cols = parseInt(prompt('Kitne columns?', '2'), 10) || 0;
    if (!rows || !cols) return;
    var html = '<table>';
    for (var r = 0; r < rows; r++) { html += '<tr>'; for (var c = 0; c < cols; c++) html += '<td>Text</td>'; html += '</tr>'; }
    html += '</table><p></p>';
    applyCmd('insertHTML', html);
  });
  editor.addEventListener('input', function () { window.renderLetter(collect(), mount); });
  document.querySelectorAll('[data-cmd]').forEach(function (btn) {
    btn.addEventListener('mousedown', function (e) {
      e.preventDefault();
      document.execCommand(btn.getAttribute('data-cmd'), false, btn.getAttribute('data-val') || null);
      window.renderLetter(collect(), mount);
    });
  });
  document.getElementById('fontSizeSel').addEventListener('change', function () {
    document.execCommand('fontSize', false, this.value);
    window.renderLetter(collect(), mount);
  });
  document.getElementById('saveBtn').addEventListener('click', function () {
    fetch('/api/letter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(collect()) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (res.ok) { data = res.j; show('Save ho gaya. Output page par naya letter nazar aayega.', true); }
        else show(res.j.error || 'Save nahi ho saka.', false);
      });
  });
  document.getElementById('resetBtn').addEventListener('click', function () {
    fetch('/api/reset', { method: 'POST' }).then(function (r) { return r.json(); })
      .then(function (d) { data = d; fill(); show('Sample data wapas aa gaya.', true); });
  });
})();
