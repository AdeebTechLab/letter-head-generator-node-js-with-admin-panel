# Job Offer Letter Generator (Node.js)

Sample Job Offer Letter jaisa design, A4 portrait, sara data edit screen se change kar sakte hain.

## Chalane ka tareeqa
```
cd offer-letter-generator-nodejs
npm install
npm start
```
- Page 1 — Output: http://localhost:3000/
- Page 2 — Edit Screen: http://localhost:3000/edit

## Notes
- Sample data pehle se laga hai (Asma Iqbal, Operations Manager, Ref ATL-0479). Edit screen se candidate, position, dates, compensation, paragraphs, letterhead contact, NTN, ref no, signature text/colour, footer services — sab change ho sakta hai. Save dabane se data `data/letter.json` mein save hota hai, Reset se sample wapas aa jata hai.
- Print/PDF: Output page par Print / Save PDF dabayein, A4 Portrait rakhein, "Background graphics (letterhead background image print ke liye ON rakhein)" ON rakhein. Letter ek hi A4 page par fit hota hai.
- QR code `public/assets/qr-code.png` hai; change karna ho to isi naam ki doosri image rakh dein. Logo edit screen se bhi change ho sakta hai.
- Ek waqt mein ek letter ka data save hota hai, login/database nahi hai — apne computer ya private network par chalayein.
