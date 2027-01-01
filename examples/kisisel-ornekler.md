# Kişisel Kurallar — Yer Tutuculu Örnekler

Bu dosya, `AGENTS.md`'ye eklemek isteyebileceğin **kişisel / makineye özel** kural örnekleridir. `<...>` yer tutucularını kendi ortamına göre doldur; kullanmayacağın bölümleri sil.

---

## Sistem ve yetkiler (örnek — kendi ortamına göre doldur)

- Bu makinede `<UAC_DURUMU>` (ör. "UAC kapalı, yönetici yetkisi otomatik onaylanıyor"). Yönetici izni gerektiren işlemlerde: `<YONETICI_YONTEMI>` (ör. doğrudan `Start-Process -Verb RunAs` ile çalıştır).
- Silme işlemlerinde varsayılan olarak çöp kutusunu kullan; kayıt defteri gibi çöpe atılamayan şeyler için önce `.reg` yedeği al.

---

## Google Drive erişimi (örnek — kendi yolunu yaz)

- Google Drive bu makinede `<DRIVE_SURUCUSU>` (ör. `G:\`) olarak bağlı; Drive klasörlerine doğrudan `<DRIVE_YOLU>\...` üzerinden erişilir.
- Çalışma klasörü: `<DRIVE_YOLU>\<PROJE_KLASORU>` (çıktılar buraya yazılınca Drive'a senkronize olur).
- rclone kuruluysa yolu: `<RCLONE_YOLU>`; token boşsa kullanma, bağlı sürücü yeterli.

---

## Yeni sohbet/proje klasörü kuralı (örnek — kendi yolunu yaz)

- Proje kökü: `<PROJE_KOKU>` (ör. `C:\Users\<KULLANICI>\Desktop\projeler`)
- Yeni bir sohbet/proje başladığında önce bu kökte o işe ait **mevcut bir proje klasörü** var mı diye kontrol et.
  - **Varsa:** O klasörün içine sohbet konusuna uygun yeni bir alt klasör aç.
  - **Yoksa:** Kökte mevcut adlandırma tarzına uygun yeni bir proje klasörü oluştur, onun içine de sohbet konusuna uygun alt klasör aç.
- Alt klasör adını kendin belirleme: kullanıcıya 2-3 kısa öneri sun ve seçtir (kullanıcı kendi adını da yazabilir; isterse alt klasör açmadan tek klasörde de karar kılınabilir).
- **Sohbet ismi = klasör ismi:** Sohbetin adı (OpenCode oturum başlığı) ile sohbetin bağlı olduğu klasörün adı, özellikle belirtilmedikçe ve sonradan değiştirilmedikçe aynı olsun.
- **Sohbet adı arayüzden değişirse:** Kullanıcı OpenCode arayüzünden sohbetin adını değiştirirse, klasörün adını da değiştirmek isteyip istemediğini sor; onay olmadan klasörü yeniden adlandırma.
- Sohbet yeni açılan alt klasörden devam eder: oturumun çalışma dizinini `session move` ile o klasöre taşı.
- Bu kural her yeni sohbette geçerlidir.
