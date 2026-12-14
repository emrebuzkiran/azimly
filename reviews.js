"use strict";

// Kapalı test (dahili test) kullanıcılarının geri bildirimleri (kullanıcı beyanı, 2026-12-14).
// Kartta yıldız gösterilmez; altta "Kapalı test kullanıcısı" yazar (app.js renderReviews).
// Yeni yorum eklerken kişinin iznini alın; ad yalnızca ad + soyadın baş harfi olsun.
const azimlyReviews = [
  {
    name: "Elif K.",
    rating: 5,
    source: "",
    tr: "Yatmadan önce 10 sayfa okumayı hedefledim. Bazı akşamlar beşte kalıyorum ama haftanın sonunda toplamı görmek çok hoşuma gidiyor.",
    en: "I set a goal of reading 10 pages before bed. Some nights I only manage five, but I love seeing the total at the end of the week."
  },
  {
    name: "Mert A.",
    rating: 5,
    source: "",
    tr: "Öğle arasında kısa bir yürüyüşe çıkıyorum. Serimi devam ettirmek için artık kahvemi de biraz daha uzaktaki kafeden alıyorum.",
    en: "I go for a short walk at lunch. To keep my streak going, I’ve started getting my coffee from a café a little farther away."
  },
  {
    name: "Deniz S.",
    rating: 4,
    source: "",
    tr: "Tatil için biriktirdiğim parayı her cuma ekliyorum. Hedefe ne kadar kaldığını görmek güzel. Keşke bu hedefi eşimle birlikte takip edebilsek.",
    en: "Every Friday I log what I’ve saved for our holiday. I like seeing how much is left to go. I wish my partner and I could track this goal together."
  },
  {
    name: "Zeynep T.",
    rating: 5,
    source: "",
    tr: "Masamda hep dolu bir su şişesi dururdu. Şimdi her bitirdiğimde işaretliyorum. Günün sonunda kaç şişe içtiğimi tahmin etmeme gerek kalmıyor.",
    en: "My water bottle used to sit full on my desk all day. Now I log each bottle as I finish it. No more guessing how much I drank."
  },
  {
    name: "Can B.",
    rating: 5,
    source: "",
    tr: "Gitarı elime almak için bir saat boş vaktim olsun diye bekliyordum. Hedefi günde 10 dakikaya indirince neredeyse her akşam çalmaya başladım.",
    en: "I used to wait until I had a whole hour free to pick up my guitar. Once I cut my goal to 10 minutes a day, I started playing almost every evening."
  },
  {
    name: "İrem Y.",
    rating: 4,
    source: "",
    tr: "Sınava hazırlanırken günlük hedefimi 40 soru olarak belirledim. Sabah 15 soru çözünce akşama kaç soru kaldığını görmek işimi kolaylaştırıyor.",
    en: "I set a goal of 40 practice questions a day for my exam. After doing 15 in the morning, I can see exactly how many I have left for the evening."
  },
  {
    name: "Burak E.",
    rating: 5,
    source: "",
    tr: "Eskiden altını kaça alıp kaça sattığımı görmek için dekontları arardım. Artık Azimly’de alış ve satış fiyatlarımı da hedefime kaç gram kaldığını da kolayca takip ediyorum.",
    en: "I used to dig through old receipts to see what I paid for each gram of gold and what I sold it for. With Azimly, it’s easy to track both prices and see how many grams I still need to reach my goal."
  }
];
