# Hayat Planlayıcı

Web Geliştirme – JavaScript Proje Yönergesi kapsamında hazırlanmış, **React.js** ve **Tailwind CSS** ile geliştirilmiş bir yaşam planlayıcı (TODO) uygulaması: uçak bileti almak, bouldering kursuna üye olmak, yılbaşı hediyesini paketletmek gibi unutmak istemediğin günlük hayat planlarını takip eder. Veriler tarayıcının **LocalStorage**'ında saklanır; sayfa yenilense de kaybolmaz.

![Ekran görüntüsü](screenshots/ana-sayfa.png)

## Özellikler (CRUD)

| İşlem | Nasıl? |
|---|---|
| **Ekle** | Formdan başlık, not, kategori, son tarih ve öncelik girip "+ Ekle" |
| **Listele** | Yapılacak / Tamamlanan filtresi, kategori filtresi, arama; son tarihe göre sıralı |
| **Güncelle** | Kalem simgesi ile düzenleme, daire ile tamamlandı işaretleme |
| **Sil** | Çöp kutusu simgesi (onaylı) ve "Tamamlananları sil" |

Ek olarak: kategoriler (Seyahat, Spor, Hediye, Sağlık, Sosyal, Ev & Yaşam), "X gün kaldı / gecikti" uyarısı, ilk açılışta örnek planlar, öncelik etiketleri, istatistik kartları ve ilerleme çubuğu, mobil uyumlu tasarım.

## Aciliyet vurgusu

Kalan gün bilgisi her kartta vurgulanmaz; yalnızca planın **önceliğine göre belirlenen eşik** içine girince büyük bir sayaç rozetine dönüşür. Tarih yaklaştıkça vurgu artar:

| Öncelik | Vurgu başlar | 
|---|---|
| Yüksek | 21 gün kala |
| Orta | 10 gün kala |
| Düşük | 4 gün kala |

Süre azaldıkça rozet önce çerçeveli (hafif), sonra dolu terracotta (güçlü), son aşamada kalın şeritli ve halkalı (kritik) görünür; son gün ve geciken planlar her zaman kritik seviyededir. Eşiğin dışındaki planlarda sadece sönük bir "X gün kaldı" metni görünür. Eşikler `src/interfaces/Task.js` içindeki `URGENCY_THRESHOLD_DAYS` ile değiştirilebilir.

## Renkler

Arayüz yalnızca 6 renk kullanır; zemin ve kartlarda bu renkler arasında yumuşak gradyan geçişleri vardır:

| Renk | Kod | Kullanım |
|---|---|---|
| Deep | `#082a36` | Sayfa zemini (koyu uç) |
| Forest | `#0f4454` | Sayfa zemini (orta), kart metni |
| Teal | `#1d6275` | Sayfa zemini (açık uç), butonlar |
| Sand | `#cab5a7` | Kartlar (koyu uç) |
| Cream | `#e8ddd3` | Kartlar (açık uç), form alanları |
| Accent | `#b84a2e` | Aciliyet rozetleri ve yüksek öncelik |

Renkler `src/index.css` içinde tanımlıdır.

## Kullanılan teknolojiler

- React 18
- Vite 6
- Tailwind CSS 4
- LocalStorage

## Klasör yapısı

```
src/
├── components/      # Tekrar kullanılabilir arayüz bileşenleri
│   ├── Header.jsx
│   ├── TaskForm.jsx     → Ekle
│   ├── TaskList.jsx     → Listele
│   ├── TaskItem.jsx     → Güncelle / Sil
│   └── FilterBar.jsx
├── pages/
│   └── HomePage.jsx     # Ana sayfa, CRUD fonksiyonları burada
├── interfaces/
│   └── Task.js          # Görev veri modeli (JSDoc typedef) ve sabitler
├── hooks/
│   └── useLocalStorage.js
├── App.jsx
├── main.jsx
└── index.css
```

## Kurulum ve çalıştırma

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # dist/ klasörüne üretim çıktısı
```

## GitHub'a yükleme

```bash
git init
git add .
git commit -m "İlk sürüm: React + Tailwind görev yöneticisi"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADIN/hayat-planlayici.git
git push -u origin main
```

GitHub'da repoyu oluştururken **Public** seçmeyi unutma.

## Netlify ile yayına alma

1. [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project → GitHub**
2. Bu repoyu seç. Ayarlar `netlify.toml` dosyasından otomatik okunur:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. **Deploy** → verilen `*.netlify.app` linkini teslim formunda paylaş.

## Canlı demo

Netlify linki: _buraya eklenecek_
