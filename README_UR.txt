# Apna AI — Node.js Backend

## شامل کیا گیا ہے
- `/api/chat`: Google Gemini سے حقیقی AI chat (API key سرور پر محفوظ)
- `/api/health`: backend status
- `/api/image` اور `/api/video`: واضح placeholder routes؛ ان کے لیے الگ provider/API ابھی منتخب اور configure کرنا ہوگا
- `public/index.html`: Apna AI mobile interface

## چلانے کا طریقہ
1. Node.js 20 یا اس سے نیا ورژن انسٹال کریں۔
2. اس فولڈر میں terminal کھولیں اور `npm install` چلائیں۔
3. `.env.example` کی کاپی بنا کر نام `.env` رکھیں۔
4. `.env` میں `GEMINI_API_KEY` کی جگہ اپنی Google AI Studio key رکھیں۔
5. `npm start` چلائیں اور `http://localhost:3000` کھولیں۔

API key کبھی `public` فولڈر یا HTML/JavaScript میں نہ رکھیں۔ `.env` فائل کسی کو شیئر نہ کریں۔
Google AI Studio: https://aistudio.google.com/app/apikey

نوٹ: Gemini کی دستیابی، مفت quota، model access اور قیمت account/region کے مطابق بدل سکتی ہے۔ AI Studio میں موجودہ limits ضرور دیکھیں۔ یہ starter project ہے، production launch سے پہلے authentication، user-specific quotas، monitoring اور abuse protection شامل کریں۔
