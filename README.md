 # Typing Speed Test App

Bu proje, klavye kullanım hızını ve doğruluğunu ölçen bir yazma testi uygulamasıdır.
Patika.dev Frontend eğitim sürecinde, React + Redux Toolkit kullanılarak geliştirilmiştir.

Kullanıcı rastgele oluşturulan kelimeleri belirli bir süre içinde yazarak:
	•	doğru / yanlış kelime sayısını,
	•	doğruluk oranını,
	•	tuş vuruşu sayısını
görebilir.

⸻

# 🚀 Proje Özellikleri
	•	⏱️ 60 saniyelik geri sayım
	•	⌨️ Yazmaya başlanınca otomatik oyun başlatma
	•	🎯 Doğru kelimeler yeşil, yanlış kelimeler kırmızı olarak gösterilir
	•	🔄 Restart butonu ile oyunu yeniden başlatabilme
	•	📊 Oyun sonunda:
	•	Doğru kelime sayısı
	•	Yanlış kelime sayısı
	•	Doğruluk yüzdesi
	•	Tuş vuruşu sayısı
	•	WPM (kelime/dakika)
	•	🇹🇷 Türkçe kelime havuzu
	•	🎨 Modern, kart tabanlı ve kullanıcı dostu arayüz

⸻

# 🧠 Kullanılan Teknolojiler
	•	React
	•	Redux Toolkit
	•	React Redux
	•	JavaScript (ES6+)
	•	CSS (Custom styling, card & grid yapıları)

⸻

# 📁 Proje Yapısı
src/
├── components/
│   ├── Header.jsx
│   ├── WordBoard.jsx
│   ├── TypingBar.jsx
│   └── ResultBox.jsx
│
├── pages/
│   └── Home.jsx
│
├── redux/
│   ├── typingSlice.js
│   └── store.js
│
├── style/
│   ├── Header.css
│   ├── Word.css
│   ├── Typing.css
│   └── Result.css
│
├── App.jsx
└── main.jsx

# 🔁 Redux State Yönetimi

Uygulama genel durumu Redux Toolkit ile yönetilmiştir.

State içinde:
	•	kelime listesi
	•	aktif kelime index’i
	•	yazılan input değeri
	•	doğru / yanlış sonuçlar
	•	süre
	•	tuş sayısı
	•	oyun durumu (idle, running, finished)
bulunur.

Bu sayede:
	•	Component’ler sade tutulmuştur
	•	Tek merkezden kontrol sağlanmıştır
	•	Uygulama akışı netleşmiştir

⸻

# 🎯 Bu Proje ile Öğrenilenler
	•	Redux Toolkit ile slice ve reducer yapısı
	•	Global state yönetimi
	•	React bileşenlerini sorumluluklarına göre ayırma
	•	useSelector ve useDispatch kullanımı
	•	Zamanlayıcı (setInterval) ile state senkronizasyonu
	•	Koşullu render (oyun durumu bazlı)
	•	CSS Grid & Flexbox ile modern UI tasarımı

⸻

# ▶️ Projeyi Çalıştırmak
npm install
npm run dev