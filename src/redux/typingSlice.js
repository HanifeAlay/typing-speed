import { createSlice } from '@reduxjs/toolkit';


// Kelime Havuzu oluşturduk
const WORD_POOL = [
  "merhaba", "bilgisayar", "klavye", "yazılım", "geliştirici",
  "react", "redux", "bileşen", "durum", "aksiyon",
  "fonksiyon", "değişken", "nesne", "dizi", "zamanlayıcı",
  "proje", "uygulama", "arayüz", "önuç", "arkaç",
  "internet", "tarayıcı", "istek", "yanıt", "veri",
  "hata", "doğru", "yanlış", "hız", "test",
  "odak", "alıştırma", "öğrenme", "tekrar", "çalışma",
  "başla", "bitir", "yeniden", "kelime", "tuş",
  "sayacı", "süre", "ekran", "sonuç", "puan",
  "doğruluk", "oran", "hesap", "başarı", "ilerleme"
];

// random kelime seçme fonksiyonu

// Fisher–Yates shuffle (gerçek karıştırma) Bununla düzeltildi
const shuffle = (arr) => {
  const a = [...arr]; // orijinal havuza dokunmuyoruz
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// random kelime seçme 
const pickRandomWords = (count = 60) => {
  const shuffled = shuffle(WORD_POOL);

  const selected = [];
  while (selected.length < count) {
    selected.push(shuffled[selected.length % shuffled.length]);
  }
  return selected;
};

// İnitalstate: uygulama ilk açıldıgında lazım olan şeyleri tanımlıyorz
const WORD_COUNT = 60;

const initialState = {
    words: pickRandomWords(WORD_COUNT),
    currentIndex: 0,// şuam yazılacak kelimenim indexi 0 ilk gelime
    typeValue: "", // input içi 
    wordResults: Array(WORD_COUNT).fill(null), // boyama için: henuz yazılmadı
    timeLeft: 60, // zaman 60 saniye
    status: "idle", // oyun durumu daha başlamadı
    correctCount: 0,  // sonuç sayıları
    wrongCount: 0, // sonuç sayıları
    keystrokes: 0 // kaç tuşa basıldı
};

// Reducerlar
const typingSlice = createSlice ({
    name: "typing",
    initialState,
    reducers: {
        // ilk karakter girilince oyunu başlat
        startGame: (state) => {
            if (state.status === "idle") {
                state.status = "running";
            }
        },

        // Her bir saniyede süre azalması
        tick: (state) => {
            if (state.status !== "running")
                return;

            state.timeLeft -= 1;

            // 0 olunca oyun biter
            if (state.timeLeft <= 0) {
                state.timeLeft = 0;
                state.status = "finished";
            }
        },
        // input güncelleme
        updateTypedValue: (state, action) => {
            // oyun bittiyse yazma 
            if (state.status === "finished")
                return;
            state.typeValue = action.payload;
        },

        // Tuş sayacı
        addKeystrokes: (state) => {
            if (state.status === "finished")
                return;
            state.keystrokes += 1;
        },

        // space / enter ile kelime gonderme 
        submitWord: (state) => {
            // oyun çalışmazsa kelime gönderme 
            if (state.status !== "running")
                return;
        
            // kullanıcının yazdıgı 
            const typed = state.typeValue.trim();
            
            // beklenen kelime 
            const expected = state.words[state.currentIndex];

            // Boşsa işlem yapma 
            if (typed.length === 0)
                return;

            // doğrumu
            const isCorrect = typed === expected;

            // sonucu kaydet 
            state.wordResults[state.currentIndex] = isCorrect ? "correct" : "wrong";

            // sayaçları güncelle
            if (isCorrect) state.correctCount += 1;
            else state.wrongCount += 1;

            // Bir sonraki kelime 
            state.currentIndex += 1;

            // input temizle
            state.typeValue = "";

            // Kelimeler biterse oyun biter
            if (state.currentIndex >= state.words.length) {
                state.status = "finished";
            }
        },

        // Restart Oyun sıfırlama
        restartGame: (state) => {
            state.words = pickRandomWords(WORD_COUNT);
            state.currentIndex = 0;
            state.typeValue = "";
            state.wordResults = Array(WORD_COUNT).fill(null);

            state.timeLeft = 60;
            state.status = "idle";

            state.correctCount = 0;
            state.wrongCount = 0;
            state.keystrokes = 0;
        }
    }
});

// Exportlar componentler de dispatch edilecek

export const { startGame, tick, updateTypedValue, addKeystrokes, submitWord, restartGame } = typingSlice.actions;
export default typingSlice.reducer;