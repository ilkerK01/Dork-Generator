# Dork Generator

##  Proje Hakkında
**Dork Generator**, siber güvenlik uzmanları ve sızma testi araştırmacıları için geliştirilmiş, Google Dorking süreçlerini otomatize eden yüksek performanslı bir bilgi toplama (OSINT) aracıdır. Manuel sorgu oluşturma karmaşasını ortadan kaldırarak, hedef odaklı hassas verilere saniyeler içinde ulaşılmasını sağlar.

##  Mimari Yapı: Domain-Driven Design (DDD)
Bu proje, karmaşık iş mantığını yönetmek ve sürdürülebilir bir kod tabanı oluşturmak amacıyla **Domain-Driven Design (DDD)** prensipleriyle tasarlanmıştır.

* **Domain Katmanı:** Projenin kalbidir. Dork üretim algoritmaları ve temel veri modelleri (`types.go`, `service.go`) burada yer alır. Herhangi bir dış kütüphaneye bağımlı değildir.
* **Application Katmanı:** Kullanıcı senaryolarını (`usecase.go`) koordine eder. Domain katmanındaki iş kurallarını uygulama akışına dönüştürür.
* **Infrastructure/Resources:** Windows ortamında profesyonel bir deneyim sunmak için `winres` yapısı ile ikon ve meta veri yönetimi sağlanmıştır.

##  Temel Özellikler
* **Gelişmiş Dork Üretimi:** Birden fazla operatörü (intitle, inurl, filetype, site vb.) dinamik olarak birleştirme.
* **Hız ve Performans:** Go (Golang) dilinin gücüyle milisaniyeler içerisinde binlerce kombinasyon üretimi.
* **Modüler Tasarım:** DDD sayesinde yeni arama motoru modülleri kolayca eklenebilir.
* **Windows Entegrasyonu:** Özel ikonlar ve meta verilerle derlenmiş yerel Windows desteği.

##  Kurulum ve Derleme
Projeyi yerel makinenizde çalıştırmak için Go ortamının kurulu olması gerekmektedir:

```bash
# Bağımlılıkları kontrol edin
go mod tidy

# Windows için derleme (Resources ile birlikte)
go-winres make

# Uygulamayı derleyin
go build -o dork-generator.exe