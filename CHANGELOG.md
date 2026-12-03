# Değişiklik günlüğü / Changelog

## [1.1.0] - 2026-12-03

### Eklendi / Added

- Kampanya slaytlarında video: YouTube, Vimeo veya doğrudan `.mp4` / `.webm` bağlantısı. Video bitince sıradaki slayta geçilir; tek slayt varsa döngüde oynar
  / Video in promotion slides: a YouTube, Vimeo or direct `.mp4` / `.webm` link. The next slide follows when the video ends; a single slide loops
- Video seçenekleri: sığdır veya doldur, gösterim süresi, başlık ve fiyatı videonun üzerinde gösterme, sesli oynatma (tarayıcı engellerse sessiz devam eder)
  / Video options: fit or fill, time limit, title and price over the video, sound (falls back to muted when the browser blocks it)
- Video açılamazsa veya oynarken takılırsa slayt görseli ve yazısıyla gösterilir, ekran takılı kalmaz
  / If a video cannot play or stalls, the slide shows its image and texts, so the screen never gets stuck
- Yazılım güncellenince açık ekranlar kendini yeniler (bu sürümden sonraki güncellemelerde)
  / Open screens reload themselves after a software update (for updates after this version)

### Düzeltildi / Fixed

- Windows sunucuda kök dizine kurulumda panel adreslerinin bozulması
  / Broken panel addresses on root installs on Windows servers

### Güncelleme / Updating

- `data/` ve `uploads/` dışındaki dosyaları değiştirin; veritabanı ilk açılışta kendiliğinden yükseltilir. Açık TV ekranlarını bir kez yenileyin (ya da 04:00'teki otomatik yenilemeyi bekleyin)
  / Replace the files except `data/` and `uploads/`; the database upgrades itself on first load. Refresh open TV screens once (or wait for the automatic refresh at 04:00)

## [1.0.0] - 2026-11-23

### Eklendi / Added

- Kategoriler, ürünler, boy seçenekleri (en çok 3 fiyat), etiketler, eski fiyat ve tükendi durumu
  / Categories, products, size options (up to 3 prices), labels, old price and sold-out state
- Toplu fiyat güncelleme: yüzde veya tutar, yuvarlama, uygulamadan önce önizleme
  / Bulk price update: percent or amount, rounding, preview before applying
- Gün, saat ve tarih aralıklı kampanya slaytları
  / Promotion slides with day, hour and date ranges
- Çoklu ekran: menü + kampanya, yalnız menü, yalnız kampanya
  / Multiple screens: menu + promotions, menu only, promotions only
- Otomatik sütun, ölçek ve sayfalama; 3 tema; yatay ve dikey ekran
  / Automatic columns, scaling and paging; 3 themes; landscape and portrait
- Güvenli görsel yükleme, logo, örnek menü
  / Safe image uploads, logo, sample menu
- SQLite ve MySQL, kurulum sihirbazı, Türkçe ve İngilizce panel
  / SQLite and MySQL, setup wizard, Turkish and English panel
