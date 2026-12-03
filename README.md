<div align="center">

<img src=".github/screenshots/mockup.jpg" alt="WD Dijital Menü" width="100%">

# WD Dijital Menü

**Kafe ve restoranlar için TV menü panosu: fiyatı panelden değiştirin, ekranda anında görünsün.**<br>
**A TV menu board for cafés and restaurants: change a price in the panel and it shows on screen instantly.**

[![PHP](https://img.shields.io/badge/PHP-8.0%2B-777bb4?logo=php&logoColor=white)](https://www.php.net)
[![SQLite / MySQL](https://img.shields.io/badge/SQLite%20%2F%20MySQL-uyumlu%20%2F%20compatible-1f5240)](#kurulum)
[![Çoklu ekran](https://img.shields.io/badge/%C3%87oklu%20ekran-multi%20screen-f0b23e)](#ekranlar)
[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/Lisans-CC%20BY--NC--SA%204.0-1f5240)](LICENSE)
[![Ücretsiz / Free](https://img.shields.io/badge/%C3%9Ccretsiz-sat%C4%B1lamaz%20%2F%20not%20for%20sale-c8553d)](#lisans)

[**Türkçe**](#türkçe) · [**English**](#english)

Geliştirici / Developer: **[Web Danışmanı](https://webdanismani.com)**<br>
Destek / Support: **[oblifex.com](https://oblifex.com)** webmaster destek forumu / webmaster support forum

</div>

---

<a id="türkçe"></a>

## Türkçe

### Nedir?

WD Dijital Menü, kafenizin veya restoranınızın TV'lerini dijital menü panosuna çeviren ücretsiz bir yazılımdır. Ürünleri, fiyatları ve kampanyaları yönetim panelinden girersiniz; TV'deki menü en geç 30 saniye içinde kendini günceller. Basılı menü değiştirmek, tabela yaptırmak ya da aylık abonelik ödemek gerekmez.

Kendi hostinginize kurulur. Akıllı TV'nin tarayıcısı, Android TV kutusu veya bir Raspberry Pi yeterlidir.

### Özellikler

- **Kategoriler ve ürünler:** Açıklama, görsel, eski fiyat (üstü çizili) ve etiketler: yeni, şefin önerisi, acı, vejetaryen, vegan, glutensiz.
- **Boy seçenekleri:** Küçük / Büyük, Tek / Duble gibi en çok üç fiyat sütunu; başlıklar menüde otomatik hizalanır.
- **Tükendi düğmesi:** Ürünü tek tıkla "Tükendi" yapın; fiyat gizlenir, panodan tek tıkla yeniden satışa açılır.
- **Toplu fiyat güncelleme:** Seçtiğiniz kategorilere yüzde veya tutar olarak zam ya da indirim, 5 veya 10'a yuvarlama. Uygulamadan önce eski ve yeni fiyatların listesini görürsünüz.
- **Kampanyalar:** Menünün yanında veya tam ekran dönen slaytlar. Gün, saat ve tarih aralığı verilebilir (ör. hafta içi 15:00-18:00); gece yarısını aşan saatler desteklenir. Görsel veya renkli arka plan.
- **Video slaytları:** Kampanyaya YouTube, Vimeo veya `.mp4` / `.webm` bağlantısı ekleyin; video slaytta oynar, bitince sıradaki slayta geçilir. Sığdır / doldur yerleşimi, süre sınırı, isteğe bağlı ses. Video açılamazsa slayt görseli ve yazısıyla gösterilir, ekran takılmaz.
- **Çoklu ekran:** Her TV için ayrı ekran ve adres: biri kahvaltıyı, diğeri içecekleri veya yalnızca kampanyaları gösterebilir.
- **Akıllı yerleşim:** Menü sütunlara kendiliğinden dağılır. Sığmazsa önce biraz küçültülür, yine sığmazsa sayfalara bölünüp sırayla gösterilir; boş yer kalırsa yazılar büyütülür.
- **3 tema:** Bistro (koyu yeşil), Gece (koyu, turuncu vurgulu) ve Beyaz. Logonuzu ekleyebilirsiniz.
- **Yatay ve dikey ekran** desteği.
- **İnternet kesintisine dayanıklı:** Bağlantı koparsa ekran son menüyü göstermeye devam eder.
- **Güvenli görsel yükleme:** Yalnızca gerçek JPG/PNG/WebP kabul edilir; yükleme klasöründe betik çalıştırılmaz.
- **Örnek menü:** Kurulumda örnek bir kafe menüsü gelir; tek tıkla silinir.
- **Türkçe ve İngilizce** panel, açık/koyu tema, mobil uyumlu (fiyatları telefondan güncelleyebilirsiniz).

### Ekran görüntüleri

| Bistro teması (menü + kampanya) | Gece teması |
|---|---|
| <img src=".github/screenshots/ekran-bistro.png" alt="Bistro"> | <img src=".github/screenshots/ekran-gece.png" alt="Gece"> |

| Beyaz tema (yalnız menü) | Tam ekran kampanya |
|---|---|
| <img src=".github/screenshots/ekran-beyaz.png" alt="Beyaz"> | <img src=".github/screenshots/ekran-kampanya.png" alt="Kampanya"> |

| Dikey ve yatay ekranlar | Dikey ekran |
|---|---|
| <img src=".github/screenshots/mockup-2.jpg" alt="Dikey ve yatay"> | <img src=".github/screenshots/ekran-dikey.png" alt="Dikey" width="260"> |

| Pano | Ürünler ve hızlı fiyat düzenleme |
|---|---|
| <img src=".github/screenshots/panel-pano.png" alt="Pano"> | <img src=".github/screenshots/panel-urunler.png" alt="Ürünler"> |

| Toplu fiyat güncelleme | Kampanya |
|---|---|
| <img src=".github/screenshots/panel-toplu-fiyat.png" alt="Toplu fiyat"> | <img src=".github/screenshots/panel-kampanya.png" alt="Kampanya"> |

| Ekranlar (koyu panel) |
|---|
| <img src=".github/screenshots/panel-ekranlar-koyu.png" alt="Ekranlar"> |

<a id="kurulum"></a>

### Kurulum

**Gereksinimler:** PHP 8.0 veya üstü, PDO (SQLite veya MySQL), mbstring. Görsel yüklemek için `uploads/` klasörü yazılabilir olmalı.

1. [Releases](../../releases) sayfasından `wd-dijital-menu.zip` dosyasını indirin.
2. Dosyaları hostinginize yükleyin (ör. `menu.siteniz.com` alt alan adına veya `/menu` klasörüne).
3. Tarayıcıda adresi açın; kurulum sihirbazında veritabanını seçin, işletme adını ve yönetici hesabını girin.
4. Örnek menüyü silin veya düzenleyin, ardından **Ekranlar** sayfasındaki adresi TV'de açın.

> `data/` klasörü veritabanını tutar; Apache ve LiteSpeed'de `.htaccess` ile korunur. **Nginx** için:
> ```nginx
> location ~ ^/(data|app|lang)/ { deny all; }
> location ~ ^/uploads/.*\.(php|phtml|phar)$ { deny all; }
> ```

<a id="ekranlar"></a>

### Ekranlar

| Görünüm | Ne gösterir? |
|---|---|
| **Menü + kampanya** | Solda menü, sağda dönen kampanyalar. Kasa üstü için ideal. |
| **Yalnız menü** | Tüm ekran menü; seçtiğiniz kategorilerle. |
| **Yalnız kampanya** | Tam ekran slaytlar. Vitrin veya giriş için. |

Her ekranın kategorileri, teması, sütun sayısı, sayfa ve slayt süreleri ayrıdır. TV'de açmak için: akıllı TV tarayıcısı, Android TV kutusunda Fully Kiosk Browser gibi bir kiosk uygulaması veya Raspberry Pi'de `chromium --kiosk "ekran adresi"`.

### Video slaytları

**Kampanyalar** sayfasında kampanyanın **Video bağlantısı** alanına adresi yapıştırmanız yeterlidir:

| Kaynak | Örnek bağlantı |
|---|---|
| YouTube (Shorts ve canlı yayın dahil) | `https://www.youtube.com/watch?v=...`, `https://youtu.be/...` |
| Vimeo (gizli bağlantılar dahil) | `https://vimeo.com/123456789` |
| Doğrudan dosya | `https://siteniz.com/video/tanitim.mp4` (`.mp4`, `.webm`) |

- Video sessiz başlar ve bitince sıradaki slayta geçilir; tek slayt varsa video döngüde oynar. **Gösterim süresi** verirseniz video o kadar saniye gösterilir.
- **Sığdır** videonun tamamını gösterir, **Doldur** alanı kaplayıp kenarları kırpar. Başlık ve fiyat isterseniz videonun üzerinde kalır.
- Video başlayana kadar ya da açılamazsa (internet yok, video silinmiş, gömülmesi kapatılmış) slaytın görseli ve yazıları gösterilir.
- **Sesli oynatma:** Tarayıcılar sesli videonun kendiliğinden başlamasını engeller; engellenirse video sessiz oynar. Ses için kiosk uygulamasında otomatik oynatma iznini açın (Fully Kiosk: *Autoplay Videos*; Chromium: `--autoplay-policy=no-user-gesture-required`).
- YouTube ve Vimeo videoları için TV'nin internete çıkabilmesi gerekir. Site `https` ise dosya bağlantısı da `https` olmalıdır.

### Güncelleme

`data/` ve `uploads/` klasörleri dışındaki dosyaları yeni sürümle değiştirin. Menünüz, görselleriniz ve ayarlarınız korunur; veritabanı ilk açılışta kendiliğinden yükseltilir. Açık TV ekranlarını bir kez yenileyin (yenilemezseniz gece 04:00'te kendileri yenilenir).

### Destek

Sorularınız, hata bildirimleriniz ve önerileriniz için **[oblifex.com](https://oblifex.com) webmaster destek forumunu** kullanın.

Kurulum, ekran ve kiosk yapılandırması veya özel geliştirme için: **[webdanismani.com](https://webdanismani.com)**

<a id="lisans"></a>

### Lisans

Bu yazılım **ücretsiz paylaşılır ve satılamaz.** [CC BY-NC-SA 4.0](LICENSE) lisansıyla yayınlanmıştır.

- Ücretsiz indirebilir, kendi işletmenizde ve müşterilerinizin işletmelerinde kullanabilirsiniz.
- Değiştirebilirsiniz; değiştirilmiş sürümü aynı lisansla ve Web Danışmanı'nı kaynak göstererek paylaşmanız gerekir.
- Yazılımı veya değiştirilmiş bir sürümünü **satamazsınız**, ücretli bir pakete veya hizmete ekleyerek **dağıtamazsınız**.

Yazı tipi (Bricolage Grotesque) SIL Open Font License 1.1 ile dağıtılır. Örnek menüdeki işletme ve ürünler kurgusaldır.

---

<a id="english"></a>

## English

### What is it?

WD Dijital Menü turns the TVs in your café or restaurant into a digital menu board. You manage products, prices and promotions in the admin panel, and the menu on the TV updates itself within 30 seconds. No reprinting menus, no signage orders, no monthly subscription.

It installs on your own hosting. A smart TV browser, an Android TV box or a Raspberry Pi is enough. The screen texts are in Turkish; the admin panel is available in Turkish and English, and the currency symbol is configurable.

### Features

- **Categories and products** with description, image, old (struck-through) price and labels: new, chef's pick, spicy, vegetarian, vegan, gluten-free.
- **Size options:** up to three price columns such as Small / Large or Single / Double, aligned automatically.
- **Sold-out switch:** one click hides the price and shows "Sold out"; one click on the dashboard puts it back on sale.
- **Bulk price update:** raise or lower prices in selected categories by percent or amount, with rounding to 5 or 10. You see old and new prices before applying.
- **Promotions:** rotating slides next to the menu or full screen, with days, hours and date ranges (overnight hours supported), image or colour background.
- **Video slides:** add a YouTube, Vimeo or direct `.mp4` / `.webm` link to a promotion; the video plays in the slide and the next slide follows when it ends. Fit or fill, a time limit and optional sound. If the video cannot play, the slide shows its image and texts instead, so the screen never stalls.
- **Multiple screens:** a separate screen and address for each TV — breakfast on one, drinks or promotions on another.
- **Smart layout:** the menu flows into columns; if it does not fit it is scaled down slightly, then split into rotating pages; spare space makes the text larger.
- **3 themes** (Bistro, Night, White) and your own logo. **Landscape and portrait** screens.
- **Resilient:** if the connection drops, the screen keeps showing the last menu.
- **Safe uploads:** only real JPG/PNG/WebP files; scripts never run in the upload folder.
- **Sample menu** on install, removable in one click. **Turkish and English** panel, light/dark theme, mobile friendly.

### Installation

**Requirements:** PHP 8.0+, PDO (SQLite or MySQL), mbstring; `uploads/` must be writable for images.

1. Download `wd-dijital-menu.zip` from [Releases](../../releases).
2. Upload the files to your hosting (e.g. `menu.example.com` or a `/menu` folder).
3. Open the address, choose the database and create your admin account in the setup wizard.
4. Delete or edit the sample menu, then open the address from the **Screens** page on the TV.

On **Nginx**, deny `^/(data|app|lang)/` and PHP files under `^/uploads/`.

### Video slides

Paste the address into the **Video link** field of a promotion: a YouTube link (Shorts and live included), a Vimeo link (unlisted links included) or a direct file ending in `.mp4` / `.webm`.

- The video starts muted and the next slide follows when it ends; with a single slide it loops. Set **Show for** to limit it to a number of seconds.
- **Fit** shows the whole video, **Fill** covers the area and crops the edges. The title and price can stay over the video.
- Until the video starts, or if it cannot play (no internet, removed video, embedding disabled), the slide shows its image and texts.
- **Sound:** browsers block videos from starting with sound on their own; if blocked, the video plays muted. Allow autoplay in your kiosk app for sound (Fully Kiosk: *Autoplay Videos*; Chromium: `--autoplay-policy=no-user-gesture-required`).
- YouTube and Vimeo need internet access on the TV. On an `https` site, file links must be `https` too.

### Updating

Replace every file except the `data/` and `uploads/` folders. Your menu, images and settings are kept, and the database upgrades itself on first load. Refresh open TV screens once (otherwise they refresh themselves at 04:00).

### Support

Use the **[oblifex.com](https://oblifex.com) webmaster support forum** for questions, bug reports and suggestions. For setup, kiosk configuration or custom development: **[webdanismani.com](https://webdanismani.com)**

### License

This software is **free and may not be sold.** Released under [CC BY-NC-SA 4.0](LICENSE): you may use it in your own and your clients' businesses and modify it; modified versions must be shared under the same license with credit to Web Danışmanı. Selling it or bundling it into a paid package or service is prohibited.

The font (Bricolage Grotesque) is distributed under the SIL Open Font License 1.1. The business and products in the sample menu are fictional.
