<div align="center">

# Arma — Futbol Bilgi Oyunları

**Tek kişilik, puan toplamalı, görsel çıkarım odaklı modern futbol bilgi yarışması platformu.**

[![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Tests](https://img.shields.io/badge/Tests-8%2F8_Passing-22C55E?style=flat-square)](#testler-ve-do%C4%9Frulama)

*245 dünya kulübü · 19 ülke · 64 yıldız futbolcu · Piksel & Çember Halkalı Zoom-Out modları*

</div>

---

## Ekran Görüntüleri

### Ana Sayfa — 6 Oyunluk Koleksiyon
![Arma Ana Sayfa](docs/screenshots/home.png)

<details open>
<summary><b>Oyun İçi Görünümler (Piksel, Zoom-Out & Futbolcu Bilmece)</b></summary>

| Arma Bilmece — Piksel Modu (`8×8` Alan Ortalamalı) | Arma Bilmece — Zoom-Out (`Çember Halkaları`) |
| :---: | :---: |
| ![Arma Bilmece Piksel Modu](docs/screenshots/arma-piksel.png) | ![Arma Bilmece Zoom-Out Modu](docs/screenshots/arma-zoom-out.png) |

**Futbolcu Bilmece — 7 Sütunlu Çıkarım Tablosu**
![Futbolcu Bilmece](docs/screenshots/futbolcu-bilmece.png)

</details>

---

## Oyun Koleksiyonu

| # | Oyun | Durum | Açıklama |
| :-: | :--- | :---: | :--- |
| 1 | **Arma Bilmece** | Oynanabilir | 19 ülkeden **245 kulübün** armasını 5 hakta bul. Ülke, kuruluş yılı, stadyum kapasitesi, pusula yönü ve Haversine km mesafesi ipuçlarıyla hedefe yaklaş. |
| 2 | **Futbolcu Bilmece** | Oynanabilir | **64 dünya ve Süper Lig yıldızını** yüz portresinden 5 hakta tanı. Ülke, mevki, yaş, boy (cm), lig ve kulüp ipuçlarıyla çıkarım yap. |
| 3 | **Stadyum Bilmece** | Yakında gelecek | Tribün detayları ve mimari kesitlerden ikonik stadyumları tahmin et. |
| 4 | **Transfer Zinciri** | Yakında gelecek | Kariyer kulüp kronolojisinden gizli futbolcuyu adım adım çöz. |
| 5 | **Forma Bilmece** | Yakında gelecek | Renk blokları, desen ve yaka detaylarından unutulmaz sezon formalarını bul. |
| 6 | **Bilgi Düellosu** | Yakında gelecek | Zamana karşı tek kişilik serilerde futbol tarihi ve istatistiklerle yarış. |

---

## Öne Çıkan Özellikler

### İki Farklı Görsel Gizleme Modu (Sol Panelden Anında Geçiş)
- **Piksel Modu:** HTML5 `<canvas>` üzerinde `240×240` kaynaktan gerçek **alan ortalamalı (box-filter)** pikselizasyon. Logolar için `5×5 → 8×8 → 12×12 → 17×17 → 24×24`, futbolcu portreleri için `6×6 → 9×9 → 13×13 → 19×19 → 28×28` kademelerinde boyut sıçraması olmadan netleşir.
- **Zoom-Out (Çember Halkaları):** Çemberin yalnızca tam ortası (`%22` yarıçap) görünür; her tahmin veya netleştirme adımında dışa doğru yeni halkalar (`%22 → %38 → %54 → %71 → %86 → %100`) akıcı geçişle açılır. Seçili büyük kulüplerde (`public/logos-zoom/`) Zoom-Out oynanışı sırasında yazısız arma varyantı kullanılır; tur sonunda orijinal arma gösterilir.

### Puanlama ve Oyun Akışı
Her turda **5 hak** bulunur; erken tahmin yüksek puan kazandırır:

| Hak | 1. Hak | 2. Hak | 3. Hak | 4. Hak | 5. Hak | Pas / Hak Dolumu |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Puan** | **500** | **400** | **300** | **200** | **100** | **0** |

- **10 Tur** (oturum özet diyaloğu ile) ve **Sınırsız Mod** desteği.
- **Tıklamayla Devam Eden Sonuç Kartı:** Doğru bilindiğinde veya tur bittiğinde tam net arma/portre ve kulüp/oyuncu profili ekranda kalır; kullanıcı `Sonraki Logo` / `Sonraki Futbolcu` butonuna tıklamadan yeni tura geçmez.
- **Adil Arama (Yalnızca İsim Eşleşmesi):** Her iki oyunun arama kutusu ülke, şehir, kulüp veya lig yazıldığında sonuç sızdırmaz; yalnızca kulüp/futbolcu adı ve bilinen kısa adları eşleşirse öneri gösterir.
- **Apple Tarzı Sakin Arayüz:** Porcelain Aydınlık varsayılan tema + tek tıkla Space Graphite Karanlık tema, kırpılmamış sürekli yuvarlatılmış yüzeyler, Web Audio ses efektleri (kapatılabilir) ve tam klavye erişilebilirliği (`/` ile aramaya odaklanma).

---

## Veri ve Lig Kapsamı

Tüm **245 kulüp arması** (`public/logos/*.png`), **9 yazısız Zoom-Out varyantı** (`public/logos-zoom/*.png`) ve **64 futbolcu portresi** (`public/players/*.jpg|png`) yerel olarak doğrulanmış dosyalardır; harici CDN kesintisi veya CORS hatası olmadan çalışır.

| Bölge / Lig | Kulüp Sayısı |
| :--- | :---: |
| Türkiye — Süper Lig | 23 |
| İngiltere — Premier League | 25 |
| İspanya — LaLiga | 23 |
| İtalya — Serie A | 20 |
| Almanya — Bundesliga | 19 |
| Fransa — Ligue 1 | 18 |
| Brezilya — Brasileirão (En Büyük 5) | 5 |
| Arjantin — Liga Profesional (En Büyük 5) | 5 |
| ABD — MLS (En Büyük 5) | 5 |
| Meksika — Liga MX (En Büyük 5) | 5 |
| Hollanda, Portekiz, Belçika (Eredivisie · Primeira Liga · Pro League) | 54 |
| Yunanistan, İskoçya, Suudi Arabistan, Azerbaycan & Avrupa Devleri | 43 |
| **Toplam Kulüp Havuzu** | **245** |

---

## Kurulum ve Çalıştırma

### Gereksinimler
- **Node.js** `>= 22.0.0` (yerel TypeScript test çalıştırıcısı için)
- **npm** `>= 10.0.0`

### Hızlı Başlangıç

```bash
git clone https://github.com/Ahmetdemirci17/quizGame.git
cd quizGame
npm install
npm run dev
```

Uygulama varsayılan olarak `http://localhost:5173` adresinde açılır.

### Komutlar

```bash
npm run dev        # Geliştirme sunucusunu başlatır (Vite HMR)
npm test           # Birim testleri + 245 logo / 9 Zoom-Out logo / 64 portre bütünlük kontrolü
npm run typecheck  # TypeScript tip kontrolü (tsc --noEmit)
npm run build      # Üretim derlemesi (tsc -b && vite build)
npm run preview    # Üretim derlemesini yerel önizler
```

---

## Proje Mimarisi

```text
quizGame/
├── docs/screenshots/          # README önizleme ekran görüntüleri
├── public/
│   ├── logos/                 # 245 doğrulanmış 500×500 şeffaf PNG kulüp arması
│   ├── logos-zoom/            # Zoom-Out modu için yazısız şeffaf PNG kulüp armaları
│   ├── players/               # 64 doğrulanmış futbolcu portresi
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── HomePage.tsx              # 6 oyun kartlı Apple tarzı ana sayfa
│   │   ├── OpticalCrestVault.tsx     # Canvas Piksel & Çember Halkalı Zoom-Out motoru
│   │   ├── ClubCombobox.tsx          # İsim odaklı kulüp arama (spoilersız)
│   │   ├── DeductionTable.tsx        # Kulüp ipucu tablosu (Ülke/Kuruluş/Kapasite/Yön/Mesafe)
│   │   ├── PlayerQuizView.tsx        # Futbolcu Bilmece oyun yöneticisi
│   │   ├── PlayerCombobox.tsx        # İsim odaklı futbolcu arama
│   │   ├── PlayerDeductionTable.tsx  # 7 sütunlu futbolcu ipucu tablosu (+ Lig sütunu)
│   │   ├── CountryFlag.tsx           # 31 ülke için net satır içi SVG bayraklar
│   │   ├── RoundRail.tsx             # 10 tur / sınırsız mod ilerleme çubuğu
│   │   ├── GameSummaryDialog.tsx     # Oturum sonu özet diyaloğu
│   │   ├── HowToPlayDialog.tsx       # Nasıl oynanır rehberi
│   │   └── ui/                       # shadcn/ui (Radix) bileşenleri
│   ├── data/
│   │   ├── clubs.ts                  # 245 kulüp metaverisi (koordinat, kuruluş, kapasite)
│   │   └── players.ts                # 64 futbolcu metaverisi (ülke, mevki, yaş, boy, lig, kulüp)
│   └── lib/
│       ├── geo.ts                    # Haversine mesafe, pusula yönü, puanlama, isim araması
│       ├── playerGame.ts             # Futbolcu çıkarım motoru & isim araması
│       ├── geo.test.ts               # Birim ve yerel varlık bütünlüğü testleri
│       └── sound.ts                  # Web Audio API ses geri bildirimleri
├── ARCHITECTURE.md            # Mimari özet
└── DECISIONS.md               # Teknik karar günlüğü
```

---

## Testler ve Doğrulama

Test paketi (`npm test`) ek bir test çatısı gerektirmeden Node 22 yerel TypeScript çalıştırıcısı ile 8 kontrol grubunu doğrular:
- `500 → 400 → 300 → 200 → 100 → 0` puan kademeleri
- Türkçe karakter normalizasyonu (`İ/ı/ş/ğ/ü/ö/ç`) ve yalnızca isim eşleşmesi (ülke/takım/lig sorgularının `0` sonuç döndürmesi)
- Haversine mesafe ve pusula yön açısı hesaplamaları
- Kulüp ve futbolcu çıkarım motoru (`leagueStatus` / `clubStatus` dahil)
- 323 kulüp PNG başlığı ve 64 futbolcu portre dosya bütünlüğü

---

## Teknoloji Yığını

- **Arayüz:** React 19, TypeScript 5.8, Tailwind CSS v4, Radix UI / shadcn/ui, Lucide Icons
- **Görsel Motor:** HTML5 2D Canvas (box-filter alan ortalamalı pikselizasyon & konsantrik çember iris)
- **Derleme & Test:** Vite 6, Node.js Test Runner

Daha fazla mimari ayrıntı için [ARCHITECTURE.md](ARCHITECTURE.md) ve [DECISIONS.md](DECISIONS.md) dosyalarına göz atabilirsiniz.
