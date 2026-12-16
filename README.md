# Kolej Postası - Halka Açık Gazete Arayüzü (`kolejpostasi.github.io`)

Bu depo, **KOLEJ POSTASI** dijital okul gazetesi projesinin ziyaretçilere açık ön yüzünü barındırır.

Doğrudan **GitHub Pages** üzerinde statik olarak barındırılmak üzere geliştirilmiştir.

---

## Mimari Genel Bakış

- **Teknoloji**: React 19, TypeScript, Vite
- **Tasarım & Stil**: Okul mavisi (`#15325b`) ve bordo (`#7b1828`) tonlarında, modern editoryal gazete hissi veren saf CSS tasarım sistemi.
- **Statik Barındırma**: Sunucu tarafı render (SSR) veya Node.js bağımlılığı yoktur; `dist/` klasörü doğrudan GitHub Pages'e dağıtılabilir.
- **İçerik Modeli**: Haberler Canva üzerinden tasarlanmış görsellerden oluşur. Görsellerin en/boy oranı korunur, çoklu sayfalarda sayfa sırası muhafaza edilir ve yüksek çözünürlüklü okuma için görsel büyütücü (lightbox) mevcuttur.
- **İlişkili Depo**: `kolejpostasi-server` (Verileri saklayan ve yöneticilerin içerik yüklediği arka yüz servisi).

---

## Ortam Değişkenleri (`.env`)

Arayüzün backend ile haberleşeceği adres `.env` dosyası üzerinden yapılandırılır:

```env
# Yerel geliştirme için:
VITE_API_BASE_URL="http://localhost:4000/api"

# Canlı sunucu (VPS) için örnek:
# VITE_API_BASE_URL="https://api.kolejpostasi.com/api"
```

Depoda bir `.env.example` şablonu yer almaktadır.

---

## Kurulum ve Yerel Çalıştırma

### 1. Bağımlılıkları Yükleme
```bash
npm install
```

### 2. Geliştirme Sunucusunu Başlatma
```bash
npm run dev
```
Varsayılan olarak `http://localhost:5173` adresinde açılır.

### 3. Üretim Derlemesi (GitHub Pages)
```bash
npm run build
```
Derleme çıktısı `dist/` dizinine üretilir.

---

## Özellikler

- **Editoryal Başlık (Masthead)**: "KOLEJ POSTASI" geçici şık tipografik logo, güncel tarih ve sayı bilgisi.
- **Dinamik Arama**: Başlık, haberi hazırlayan öğrenci adı veya etiketlere göre anlık arama.
- **Tıklanabilir Etiketler**: Etikete tıklandığında akış anında o etikete ait haberleri filtreler.
- **Çoklu Canva Sayfası Desteği**: Çok sayfalı okul gazetesi bültenlerinde sayfa numaraları ve sayfa geçiş butonları.
- **Okuma Kolaylığı (Büyüteç/Lightbox)**: Görsellerin üzerindeki yazıların rahat okunabilmesi için tam ekran okuma kipi.
- **Sıfır Gizli Bilgi**: Bu depoda hiçbir kimlik doğrulama, API anahtarı veya gizli veri tutulmaz; yalnızca halka açık `GET /api/posts` ve `GET /api/tags` uç noktaları tüketilir.
