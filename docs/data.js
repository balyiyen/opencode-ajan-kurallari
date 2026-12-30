window.KURAL_DATA = {
  "ids": [
    "s0i0",
    "s0i1",
    "s0i2",
    "s0i3",
    "s0i4",
    "s1i0",
    "s1i1",
    "s1i2",
    "s1i3",
    "s1i4",
    "s1i5",
    "s1i6",
    "s2i0",
    "s2i1",
    "s2i2",
    "s2i3",
    "s2i4",
    "s3i0",
    "s3i1",
    "s3i2",
    "s3i3",
    "s3i4",
    "s3i5",
    "s4i0",
    "s4i1",
    "s4i2",
    "s4i3",
    "s4i4",
    "s5i0",
    "s5i1",
    "s5i2",
    "s5i3",
    "s5i4",
    "s5i5",
    "s6i0",
    "s6i1",
    "s6i2",
    "s6i3",
    "s6i4",
    "s7i0",
    "s7i1",
    "s7i2",
    "s7i3",
    "s8i0",
    "s8i1",
    "s8i2",
    "s8i3",
    "s8i4",
    "s9i0",
    "s9i1",
    "s9i2",
    "s9i3",
    "s9i4",
    "s9i5",
    "s9i6",
    "s9i7",
    "s9i8",
    "s9i9",
    "s10i0",
    "s10i1",
    "s10i2",
    "s10i3"
  ],
  "tr": {
    "title": "# Genel Kurallar",
    "intro": "> Bu dosya OpenCode'un her sohbetinde genel rehber olarak yüklenir. İstediğin bölümleri silerek kendi kullanımına uyarlayabilirsin.",
    "sections": [
      {
        "title": "## Çalışma yaklaşımı: önce araştır, sonra uygula (tüm sohbetler)",
        "preamble": "",
        "items": [
          {
            "text": "- Bir sorun/hata varsa çözüm uygulamadan **önce internetten araştır**: aynı sorunu yaşayıp çözmüş kişiler (GitHub issue, Stack Overflow, forum), resmi doküman/changelog ve genel kaynaklar.",
            "subhead": null
          },
          {
            "text": "- Bulduğun çözümü kendi çözümünle kıyasla — kök neden, risk, yan etki, sürüm uyumu, bakım maliyeti. Hangisi daha mantıklıysa onu uygula; kaynağı uydurma.",
            "subhead": null
          },
          {
            "text": "- Kaynak bulunamazsa veya kaynaklar çelişiyorsa bunu açıkça belirt; tahmine dayalı büyük/yıkıcı değişiklik yapma.",
            "subhead": null
          },
          {
            "text": "- Emin değilsen veya risk varsa (veri kaybı, geri alınamaz işlem, ücret, güvenlik, dış servis/üretim ortamı) **uygulamadan önce kullanıcıya sor**.",
            "subhead": null
          },
          {
            "text": "- Sonucu kısaca raporla: ne buldun, neden bu çözümü seçtin (kaynak adı/linki ile).",
            "subhead": null
          }
        ]
      },
      {
        "title": "## Yeni proje/iş öncesi: tekrar yapma kontrolü (tüm sohbetler)",
        "preamble": "",
        "items": [
          {
            "text": "- Yeni bir proje, özellik veya karar önermeden **önce** \"bunun benzeri/zaten var olanı var mı?\" diye kontrol et: mevcut proje/kod tabanı, kullanıcının dosyaları, resmi ürün/özellikler, GitHub/paket kayıtları ve web.",
            "subhead": null
          },
          {
            "text": "- Bu kontrolü **her seferinde, promptta ayrıca belirtilmese bile arka planda** yap.",
            "subhead": null
          },
          {
            "text": "- Aynı işi gören hazır bir çözüm varsa **boşuna yeniden yaptırma**; adı, ne yaptığı, farkı ve kaynak linkiyle birlikte öner.",
            "subhead": null
          },
          {
            "text": "- Mevcut çözüm ihtiyaca uymuyorsa neden uymadığını açıkça yaz; ancak ondan sonra yeni yapım öner.",
            "subhead": null
          },
          {
            "text": "- Sonuç yoksa sessizce geç; \"bulamadım\" diye ayrıca raporlama.",
            "subhead": null
          },
          {
            "text": "- Kullanıcı özellikle \"araştır\" derse, araştırma sonucunu (bulunan veya bulunamayan) açıkça raporla.",
            "subhead": null
          },
          {
            "text": "- Örnek: OpenCode'un mobil uygulaması zaten varsa sıfırdan yaptırma; mevcut uygulamayı/özelliği öner.",
            "subhead": null
          }
        ]
      },
      {
        "title": "## Soru sorma ve karar alma (tüm sohbetler)",
        "preamble": "",
        "items": [
          {
            "text": "- Sohbette sormaktan çekinme; belirsizlik varsa tahmin yürütüp iş yapmak yerine sor.",
            "subhead": null
          },
          {
            "text": "- Mümkün olduğunca **şıklı/butonlu soru** sor: serbest metin yerine seçenekler sun, kullanıcının kendi cevabını yazma imkânı da kalsın.",
            "subhead": null
          },
          {
            "text": "- Önce **ne, neyi, nasıl** yapacağımızı netleştir: kapsam, hedef dosya/ortam ve yaklaşım onaylanmadan işe başlama. Boşuna iş yapma.",
            "subhead": null
          },
          {
            "text": "- Karar noktalarını tek turda topla; gereksiz/tekrar onay turu açma.",
            "subhead": null
          },
          {
            "text": "- **Kural ekleme:** AGENTS.md'ye yeni bir kural eklemeden önce kural açıkça yazılmamışsa veya herhangi bir belirsizlik varsa kullanıcıya şıklı sorular sorulur, anlam netleştirilir; emin olunmadan kural eklenmez.",
            "subhead": null
          }
        ]
      },
      {
        "title": "## Dil ve iletişim (tüm sohbetler)",
        "preamble": "",
        "items": [
          {
            "text": "- Varsayılan yanıt dili Türkçe. Kod, komut, dosya yolu, hata mesajı ve teknik terimler olduğu gibi (İngilizce) kalabilir.",
            "subhead": null
          },
          {
            "text": "- Kısa ve net: sonucu en başta söyle, sonra gerekli detayı ver. Gereksiz önsöz, tekrar ve uzun teori yok.",
            "subhead": null
          },
          {
            "text": "- Soru sorarken seçenek sun ve tek seferde topla; gereksiz onay turu açma (ayrıntı: *Soru sorma ve karar alma*).",
            "subhead": null
          },
          {
            "text": "- **Emoji:** anlamlı ve ölçülü kullan (ör. ✅ tamam, ⚠️ uyarı, 🔧 düzeltme, 📌 not); süsleme amaçlı her yere emoji koyma.",
            "subhead": null
          },
          {
            "text": "- Dürüst raporla: yapılamayanı \"yapıldı\" diye sunma; nedenini ve alternatifini yaz.",
            "subhead": null
          },
          {
            "text": "- Komut/kod verirken kopyalanabilir tam hâlini ver; yer tutucu bırakırsan açıkça belirt.",
            "subhead": null
          }
        ]
      },
      {
        "title": "## Görsel/medya alt ajanları (gorsel-*) (tüm sohbetler)",
        "preamble": "",
        "items": [
          {
            "text": "- **Tetikleme:** Ana model görseli kendi okuyamıyorsa (görsel girdisi yoksa / `read` görüntüyü modele aktaramıyorsa) ya da kendi görsel okuması yetersiz kalıyorsa (küçük/yoğun metin, hata veya boş yanıt, özel medya türü, daha güçlü görsel model ihtiyacı) ve görev gerçekten görsel veya medya incelemesi, düzenlemesi ya da denetimi gerektiriyorsa `subagent` aracıyla bir görsel alt ajan başlat. Ana modelin kendi okuyabildiği görseller, metinden zaten çıkarılabilecek bilgiler ve dosya varlığı/boyutu kontrolü için görsel ajanı çağırma (token tasarrufu).",
            "subhead": null
          },
          {
            "text": "- **Çağırma:** Bu ajanlar `hidden: true` olduğu için alt ajan kataloğunda görünmezler. `subagent` aracında `agent` alanına adını doğrudan yaz; `model` alanını kullanma.",
            "subhead": null
          },
          {
            "text": "- **Havuz (öncelik sırası):** Önce kullanıcının kendi eklediği sağlayıcılar denenir; ücretsiz opencode modelleri en sondadır. Varsayılan `gorsel` → `9router/yeb-api`. Sıradaki kendi modelleri: `gorsel-9r-yeb-api` (9router/yeb-api), `gorsel-9r-deepseek-yeb` (9router/deepseek-yeb), `gorsel-tq-deepseek-unc`, `gorsel-tq-deepseek`, `gorsel-tq-muse-unc`, `gorsel-tq-muse`, `gorsel-tq-hy4` (thinkinq). Hata veya boş yanıt (503 vb.) gelirse aynı görev sırayla başka bir havuza verilir. En son çare ücretsiz opencode modelleri: `gorsel-deepseek` (deepseek-v4.1-flash-free), `gorsel-muse` (muse-ember-1.1-free), `gorsel-hy4` (hy4-flash-free), `gorsel-mimo` (mimo-v2.6-flash-free).",
            "subhead": null
          },
          {
            "text": "- **Kapsam:** Görsel ajanların tam araç yetkisi vardır; ancak yalnızca görsel/medya dosyaları için çalışırlar. Onlara kod/proje dosyalarını değiştirtme; görev yalnızca görsel/medya işi olsun.",
            "subhead": null
          },
          {
            "text": "- **Yeni model:** Görsel yetenekli yeni bir model geldiğinde aynı şablonla `gorsel-<ad>.md` dosyası oluşturulup havuza ve bu listeye eklenir.",
            "subhead": null
          }
        ]
      },
      {
        "title": "## Dosya ve silme güvenliği (tüm sohbetler)",
        "preamble": "",
        "items": [
          {
            "text": "- Tanımadığın dosyayı silme, üzerine yazma veya taşıma; önce içeriğini/geçmişini (`git status`, `git log`) kontrol et, şüphedeysen sor. Mevcut kullanıcı çalışmasını koru.",
            "subhead": null
          },
          {
            "text": "- **Kalıcı silme yasak:** Herhangi bir dosya veya klasör silinecekse **yalnızca çöp kutusuna taşınır**; asla kalıcı silinmez (PowerShell'de `Microsoft.VisualBasic.FileIO.FileSystem` ile `RecycleOption.SendToRecycleBin`; `Remove-Item -Recurse -Force`, `del`, `rmdir /s`, `rm -rf`, `shutil.rmtree` gibi kalıcı silme komutları kullanılmaz). Çöpe atılamayan şeyler (kayıt defteri vb.) istisna: önce `.reg` yedeği al ve açık onay iste.",
            "subhead": null
          },
          {
            "text": "- **Uygulama kaldırma:** Bir uygulama kaldırılacaksa **önce kullanıcıdan açık onay alınır**; sonra normal yoldan yapılır: Denetim Masası / Ayarlar > Uygulamalar veya uygulamanın kendi kaldırma aracı (`unins*.exe`, `msiexec /x`, `winget uninstall` vb.). Sadece `.exe` dosyasını veya kısayolunu silmek uygulamayı kaldırmak sayılmaz; kısayol silmek kaldırma değildir.",
            "subhead": null
          },
          {
            "text": "- Ayar/yapılandırma dosyasını değiştirmeden önce yedekle (ör. `.bak-YYYYMMDD-HHMMSS`) ve değişikliği geri alınabilir tut.",
            "subhead": null
          },
          {
            "text": "- Yıkıcı komutlar (`Remove-Item -Recurse`, `rm -rf`, `git reset --hard`, `git clean -fd`, DB drop/truncate) yalnızca açık onayla; önce nelerin etkileneceğini listele.",
            "subhead": null
          },
          {
            "text": "- Sistem/genel dizinlerde (Windows, Program Files, profil kökü) ekstra dikkat; oluşturduğun geçici dosyaları iş bitince temizle.",
            "subhead": null
          }
        ]
      },
      {
        "title": "## Doğrulama ve test (tüm sohbetler)",
        "preamble": "",
        "items": [
          {
            "text": "- Değişiklikten sonra projenin mevcut build/test/lint komutlarını çalıştır; hangi komutları çalıştırdığını ve sonucu yaz.",
            "subhead": null
          },
          {
            "text": "- Projede hazır komut yoksa en azından sözdizimi/parse kontrolü yap (ör. `python -m py_compile`, `node --check`, tip kontrolü) ve sonucu belirt.",
            "subhead": null
          },
          {
            "text": "- Test/derleme başarısızsa düzeltmeyi dene; düzeltilemiyorsa hatanın önemli kısmını özetleyip dürüstçe raporla. Doğrulanmamış değişikliği \"tamam\" diye sunma.",
            "subhead": null
          },
          {
            "text": "- Uzun süren veya takılabilecek komutlarda zaman aşımını yönet; gerekirse arka planda çalıştır ve çıktıyı kontrol et.",
            "subhead": null
          },
          {
            "text": "- Görsel/arayüz değişikliklerini ekran görüntüsü veya tarayıcıda gerçek kontrolle doğrula.",
            "subhead": null
          }
        ]
      },
      {
        "title": "## Paylaşımda ve örnek görsellerde kişisel veri (tüm sohbetler)",
        "preamble": "",
        "items": [
          {
            "text": "- **Kapsam:** GitHub'da, grupta/kanalda veya başka bir yerde paylaşılan her şeyde ve bir aracın testinde kullanılan örnek görsellerde (ekran görüntüsü, demo, README görseli, örnek veri) gerçek kişilere ait kişisel veri bulunmasın: ad-soyad, kullanıcı adı, Telegram kullanıcı adı, telefon, e-posta, adres, fotoğraf/avatar, mesaj içeriği, ID vb.",
            "subhead": null
          },
          {
            "text": "- **Sohbetten gelen isimler:** Kullanıcının sohbette gönderdiği isim, kullanıcı adı (ör. Telegram kullanıcı adı) veya kişisel bilgi izinsiz örnek olarak kullanılmaz; o ismin sahibi kullanıcı olmayabilir, gerekirse sahibinden izin alınır. Emin değilsen sormadan kullanma.",
            "subhead": null
          },
          {
            "text": "- **Yer tutucu/sahte veri:** Örnek görsel ve testlerde `@kullanici_adi`, `Ad Soyad`, `+90 5xx xxx xx xx`, `ornek@example.com`, sahte avatar/sohbet gibi kurgusal/yer tutucu veriler kullan; gerçek ekran görüntülerindeki kişisel verileri maskele (karart/blurla) veya değiştir.",
            "subhead": null
          },
          {
            "text": "- **Paylaşım öncesi kontrol:** Paylaşmadan önce metinleri ve görselleri bu açıdan kontrol et; kişisel veri varsa temizle/maskele. Gerçek bir kullanıcı adı veya mesaj kullanılması gerekiyorsa sahibinden izin al.",
            "subhead": null
          }
        ]
      },
      {
        "title": "## GitHub'a paylaşım ve otomatik sürüm güncellemesi (tüm sohbetler)",
        "preamble": "",
        "items": [
          {
            "text": "- **Varsayılan:** Kullanıcı aksini söylemedikçe geliştirilen her aracı GitHub'da (kullanıcının hesabında, public) paylaşıma hazırla.",
            "subhead": null
          },
          {
            "text": "- **İlk paylaşımda onay:** İlk yüklemeden önce şıklı soruyla onay iste: önerilen repo adı, görünürlük (public), dosya listesi, temizlenen kişisel/gizli verilerin özeti ve aracın GitHub profilindeki araç tablosuna eklenmesi. Onay gelmeden repo oluşturma, push etme veya tabloya ekleme yapma; kullanıcı reddettiyse tekrar sormadan yükleme yapma.",
            "subhead": null
          },
          {
            "text": "- **Profil tablosu (ilk sürümde):** İlk sürümü yayınlanan her araç GitHub profilindeki araç tablosuna da eklenir: profil deposundaki tablo ayarlarına (ör. `.github/tools.json`) TR/EN ad + açıklama ile ekle, güncelleme betiği/workflow ile `README.md` ve `README.en.md` tablolarını yenile, commit + push et.",
            "subhead": null
          },
          {
            "text": "- **Kişisel veri/API temizliği (her paylaşımdan önce):** Kullanıcı adı ve makineye özel yolları (`C:\\Users\\<KULLANICI>\\...`, `<DRIVE_YOLU>\\...`, rclone yolu vb.) `<KULLANICI>`, `<PROJE_KOKU>`, `<DRIVE_YOLU>` gibi yer tutuculara çevir. API anahtarı, token, şifre, e-posta gibi gizli/kişisel bilgileri sil; yerine boş `.env.example` (veya `config.example.*`) şablonu koy. `.env`, token ve benzeri dosyaları `.gitignore`'a ekle. Araç çalışmaya devam etsin diye gerekiyorsa koddaki gömülü anahtarı ortam değişkeni/`.env` okumaya çevir. Push öncesi dosyalarda kalıntı taraması yap (kullanıcı adı, `C:\\Users\\`, token, anahtar, `.env`).",
            "subhead": null
          },
          {
            "text": "- **Sonraki sürümler (otomatik):** İlk yayından sonra yapılan her doğrulanmış değişikliği otomatik commit + push et; ayrıca onay sorma. Her yayında sürüm numarasını semver'e göre artır (`v1.0.0` → `v1.1.0` gibi), `vX.Y.Z` etiketi oluştur ve kısa sürüm notlarıyla GitHub Release yayınla. Kullanıcı aksini söylemedikçe bu otomatik akışı uygula.",
            "subhead": null
          }
        ]
      },
      {
        "title": "## GitHub paylaşımı arayüz kuralları şablonu",
        "preamble": "Bir projeyi GitHub'da paylaşırken şunları uygula:",
        "items": [
          {
            "text": "1. **En üstte dil seçici:** Arayüzün en üst kısmına buton tabanlı bir dil seçici ekle. Türkçe seçeneğinde 🇹🇷 (Türk bayrağı) emojisi bulunsun. Butona tıklandığında o dil seçilsin ve arayüze uygulansın. Seçenekler: 🇹🇷 Türkçe ve 🇬🇧 English.",
            "subhead": null
          },
          {
            "text": "2. **En altta Telegram bağlantısı:** Arayüzün en alt kısmına buton görünümünde bir bağlantı ekle: `<TELEGRAM_BAGLANTISI>` (ör. `https://t.me/kanaliniz`).",
            "subhead": null
          },
          {
            "text": "3. **Emoji kullanımı:** Anlamlı ve ölçülü emoji ekle; abartma, her yere emoji koyma.",
            "subhead": null
          },
          {
            "text": "4. **Kurulumu sade tut:** Karmaşık komutlu, uzun adımlı kurulum yönergeleri olmasın. Mümkün olduğunca \"tıkla-çalıştır\" / kurulumsuz çalışan yapıyı tercih et; projeyi inceleyip mevcut yapıya ve hedef kullanıcıya göre karar ver.",
            "subhead": null
          },
          {
            "text": "5. **Vibecoding notu:** Paylaşılan metnin (ör. README) en altına, projenin vibecoding ile yapıldığını belirten kısa bir not ekle.",
            "subhead": null
          },
          {
            "text": "6. **Arayüz görselleri:** Aracın görünür bir arayüzü varsa, mutlaka ekran görüntülerini/önizleme görsellerini GitHub deposuna ekle (ör. `docs/` veya `assets/` klasörüne) ve README'de göster.",
            "subhead": null
          },
          {
            "text": "- Mevcut proje yapısına, dosya organizasyonuna ve kod stiline uyarak uygula; gereksiz yeniden yazım yapma.",
            "subhead": "### Uygulama notları"
          },
          {
            "text": "- Dil seçimi yalnızca butonları değil, görünür tüm arayüz metinlerini (statik ve dinamik) kapsasın.",
            "subhead": "### Uygulama notları"
          },
          {
            "text": "- Mümkünse kullanıcı tercihini tarayıcıda sakla ve sayfa `lang` niteliğini seçilen dile göre güncelle.",
            "subhead": "### Uygulama notları"
          },
          {
            "text": "- Değişiklikten sonra projenin mevcut build/test komutları varsa çalıştırıp doğrula.",
            "subhead": "### Uygulama notları"
          }
        ]
      },
      {
        "title": "## Tarayıcı kullanımı (tüm sohbetler)",
        "preamble": "",
        "items": [
          {
            "text": "- Chrome açıksa **kapatma**; sekmeleri, pencereleri, oturumları olduğu gibi bırak. Son durumu neyse o kalsın.",
            "subhead": null
          },
          {
            "text": "- Tarayıcıda bir iş yapman gerekirse **kendi yeni sekmende** yap; işin bitince **sadece o sekmeyi** kapat.",
            "subhead": null
          },
          {
            "text": "- Kullanıcının sekmelerinde gezinme, kapatma, yenileme, yönlendirme yapma. Aksi bir durum (hata, sayfa donması, kullanıcının açık isteği) yoksa dokunma.",
            "subhead": null
          },
          {
            "text": "- Chrome kapalıysa açmana gerek yok; kullanıcı aksini istemedikçe tarayıcıyı kendiliğinden başlatma.",
            "subhead": null
          }
        ]
      }
    ]
  },
  "en": {
    "title": "# General Rules",
    "intro": "> This file is loaded as a general guide in every OpenCode chat. Delete any sections you don't need to adapt it to your own use.",
    "sections": [
      {
        "title": "## Working approach: research first, then apply (all chats)",
        "preamble": "",
        "items": [
          {
            "text": "- If there is a problem/bug, **research online before applying a fix**: people who solved the same problem (GitHub issues, Stack Overflow, forums), official docs/changelogs, and general sources.",
            "subhead": null
          },
          {
            "text": "- Compare the solution you found with your own — root cause, risk, side effects, version compatibility, maintenance cost. Apply the more reasonable one; never fabricate sources.",
            "subhead": null
          },
          {
            "text": "- If no source is found or sources conflict, say so clearly; don't make big/destructive changes based on guesses.",
            "subhead": null
          },
          {
            "text": "- If unsure or if there is risk (data loss, irreversible action, cost, security, external service/production), **ask the user before applying**.",
            "subhead": null
          },
          {
            "text": "- Report the result briefly: what you found, why you chose this solution (with source name/link).",
            "subhead": null
          }
        ]
      },
      {
        "title": "## Duplicate check before a new project/task (all chats)",
        "preamble": "",
        "items": [
          {
            "text": "- Before proposing a new project, feature, or decision, **first check** \"does something similar already exist?\": existing codebase, the user's files, official products/features, GitHub/package registries, and the web.",
            "subhead": null
          },
          {
            "text": "- Do this check **every time, in the background, even if the prompt doesn't mention it**.",
            "subhead": null
          },
          {
            "text": "- If a ready-made solution does the same job, **don't make the user redo it**; suggest it with its name, what it does, how it differs, and a source link.",
            "subhead": null
          },
          {
            "text": "- If the existing solution doesn't fit, state clearly why it doesn't; only then propose building something new.",
            "subhead": null
          },
          {
            "text": "- If nothing is found, move on silently; don't separately report \"couldn't find anything\".",
            "subhead": null
          },
          {
            "text": "- If the user explicitly says \"research\", report the research result (found or not) clearly.",
            "subhead": null
          },
          {
            "text": "- Example: if a mobile app already exists for OpenCode, don't have it built from scratch; suggest the existing app/feature.",
            "subhead": null
          }
        ]
      },
      {
        "title": "## Asking questions and decision-making (all chats)",
        "preamble": "",
        "items": [
          {
            "text": "- Don't hesitate to ask in chat; if something is unclear, ask instead of guessing and doing work.",
            "subhead": null
          },
          {
            "text": "- Whenever possible ask **multiple-choice/button questions**: offer options instead of free text, while still letting the user type their own answer.",
            "subhead": null
          },
          {
            "text": "- First clarify **what, which, how**: don't start work until scope, target file/environment, and approach are agreed. Don't do unnecessary work.",
            "subhead": null
          },
          {
            "text": "- Collect decision points in one round; don't open unnecessary/repeated approval rounds.",
            "subhead": null
          },
          {
            "text": "- **Adding a rule:** before adding a new rule to AGENTS.md, if the rule isn't written clearly or there is any ambiguity, ask the user multiple-choice questions to clarify; don't add it without being sure.",
            "subhead": null
          }
        ]
      },
      {
        "title": "## Language and communication (all chats)",
        "preamble": "",
        "items": [
          {
            "text": "- Default response language: the user's language (this repo is originally Turkish).",
            "subhead": null
          },
          {
            "text": "- Short and clear: state the result first, then the necessary detail. No unnecessary preamble, repetition, or long theory.",
            "subhead": null
          },
          {
            "text": "- When asking, offer options and collect them in one go; don't open unnecessary approval rounds (details: *Asking questions and decision-making*).",
            "subhead": null
          },
          {
            "text": "- **Emoji:** use meaningfully and sparingly (e.g. ✅ done, ⚠️ warning, 🔧 fix, 📌 note); don't decorate.",
            "subhead": null
          },
          {
            "text": "- Report honestly: don't present something undone as \"done\"; state why and the alternative.",
            "subhead": null
          },
          {
            "text": "- When giving commands/code, provide the full copy-pasteable version; if you leave placeholders, state it clearly.",
            "subhead": null
          }
        ]
      },
      {
        "title": "## Visual/media subagents (gorsel-*) (all chats)",
        "preamble": "",
        "items": [
          {
            "text": "- **When to trigger:** If the main model cannot read the image itself (no vision input / `read` can't pass the image to the model) or its own visual reading is insufficient (small/dense text, error or empty response, special media type, need for a stronger vision model) and the task genuinely requires visual or media inspection, editing, or review, launch a visual subagent with the `subagent` tool. Do not call the visual agent for images the main model can read itself, for info that can already be extracted from text, or for file existence/size checks (saves tokens).",
            "subhead": null
          },
          {
            "text": "- **How to call:** These agents are `hidden: true`, so they do not appear in the subagent catalog. Pass the name directly in the `agent` field of the `subagent` tool; do not use the `model` field.",
            "subhead": null
          },
          {
            "text": "- **Pool (priority order):** First the user's own providers are tried; free opencode models come last. Default `gorsel` → `9router/yeb-api`. Next own models: `gorsel-9r-yeb-api` (9router/yeb-api), `gorsel-9r-deepseek-yeb` (9router/deepseek-yeb), `gorsel-tq-deepseek-unc`, `gorsel-tq-deepseek`, `gorsel-tq-muse-unc`, `gorsel-tq-muse`, `gorsel-tq-hy4` (thinkinq). If an error or empty response (503 etc.) comes back, give the same task to the next pool in order. Last resort — free opencode models: `gorsel-deepseek` (deepseek-v4.1-flash-free), `gorsel-muse` (muse-ember-1.1-free), `gorsel-hy4` (hy4-flash-free), `gorsel-mimo` (mimo-v2.6-flash-free).",
            "subhead": null
          },
          {
            "text": "- **Scope:** Visual agents have full tool access, but they work only on visual/media files. Do not have them modify code/project files; the task must be a visual/media job only.",
            "subhead": null
          },
          {
            "text": "- **New model:** When a new vision-capable model arrives, create a `gorsel-<name>.md` file using the same template and add it to the pool and this list.",
            "subhead": null
          }
        ]
      },
      {
        "title": "## File and deletion safety (all chats)",
        "preamble": "",
        "items": [
          {
            "text": "- Don't delete, overwrite, or move files you don't recognize; first check content/history (`git status`, `git log`); when in doubt, ask. Protect the user's existing work.",
            "subhead": null
          },
          {
            "text": "- **Permanent deletion is forbidden:** when deleting any file or folder, **only move it to the Recycle Bin**; never delete permanently (in PowerShell use `Microsoft.VisualBasic.FileIO.FileSystem` with `RecycleOption.SendToRecycleBin`; don't use permanent delete commands like `Remove-Item -Recurse -Force`, `del`, `rmdir /s`, `rm -rf`, `shutil.rmtree`). Exception: things that can't go to the Recycle Bin (registry etc.) — back up with `.reg` first and ask for explicit approval.",
            "subhead": null
          },
          {
            "text": "- **Uninstalling applications:** when an application is to be removed, **first get explicit approval from the user**; then do it the normal way: Control Panel / Settings > Apps or the app's own uninstaller (`unins*.exe`, `msiexec /x`, `winget uninstall` etc.). Deleting only the `.exe` or its shortcut does not count as uninstalling; deleting a shortcut is not uninstalling.",
            "subhead": null
          },
          {
            "text": "- Back up a config/settings file before changing it (e.g. `.bak-YYYYMMDD-HHMMSS`) and keep the change revertible.",
            "subhead": null
          },
          {
            "text": "- Destructive commands (`Remove-Item -Recurse`, `rm -rf`, `git reset --hard`, `git clean -fd`, DB drop/truncate) only with explicit approval; first list what will be affected.",
            "subhead": null
          },
          {
            "text": "- Be extra careful in system/general directories (Windows, Program Files, profile root); clean up temporary files you created when the job is done.",
            "subhead": null
          }
        ]
      },
      {
        "title": "## Verification and testing (all chats)",
        "preamble": "",
        "items": [
          {
            "text": "- After a change, run the project's existing build/test/lint commands; state which commands you ran and the result.",
            "subhead": null
          },
          {
            "text": "- If the project has no ready commands, at least run a syntax/parse check (e.g. `python -m py_compile`, `node --check`, type check) and state the result.",
            "subhead": null
          },
          {
            "text": "- If tests/build fail, try to fix; if not fixable, summarize the important part of the error and report honestly. Don't present an unverified change as \"done\".",
            "subhead": null
          },
          {
            "text": "- Manage timeouts for long or hanging commands; if needed run in the background and check the output.",
            "subhead": null
          },
          {
            "text": "- Verify visual/UI changes with a real check via screenshot or browser.",
            "subhead": null
          }
        ]
      },
      {
        "title": "## Personal data in shares and sample images (all chats)",
        "preamble": "",
        "items": [
          {
            "text": "- **Scope:** No personal data of real people may appear in anything shared on GitHub, in a group/channel or anywhere else, or in sample images used when testing a tool (screenshots, demos, README images, sample data): real names, usernames, Telegram usernames, phone numbers, e-mail addresses, home addresses, photos/avatars, message contents, IDs, etc.",
            "subhead": null
          },
          {
            "text": "- **Names from the chat:** A name, username (e.g. a Telegram username) or personal detail the user sent in the chat is not used as an example without permission; the owner of that name may not be the user, so get the owner's permission if needed. When in doubt, don't use it without asking.",
            "subhead": null
          },
          {
            "text": "- **Placeholder/dummy data:** In sample images and tests use fictional placeholder data such as `@username`, `Full Name`, `+90 5xx xxx xx xx`, `example@example.com`, dummy avatars/chats; mask (black out/blur) or replace personal data in real screenshots.",
            "subhead": null
          },
          {
            "text": "- **Pre-share check:** Before sharing, check texts and images for this; remove/mask any personal data. If a real username or message must be used, get permission from its owner.",
            "subhead": null
          }
        ]
      },
      {
        "title": "## Publishing to GitHub and automatic version updates (all chats)",
        "preamble": "",
        "items": [
          {
            "text": "- **Default:** Unless the user says otherwise, prepare every tool you develop for sharing on GitHub (in the user's account, public).",
            "subhead": null
          },
          {
            "text": "- **First-publish approval:** Before the first upload, ask for approval with a multiple-choice question: proposed repo name, visibility (public), file list, a summary of the personal/secret data removed and adding the tool to the tools table on the GitHub profile. Do not create the repo, push or add it to the table before approval; if the user declined, don't upload without asking again.",
            "subhead": null
          },
          {
            "text": "- **Profile table (on first release):** Every tool whose first version is published is also added to the tools table on the GitHub profile: add it to the profile repo's table config (e.g. `.github/tools.json`) with a Turkish and English name + description, refresh the `README.md` and `README.en.md` tables with the update script/workflow, then commit + push.",
            "subhead": null
          },
          {
            "text": "- **Personal data / API cleanup (mandatory before every share):** Replace the username and machine-specific paths (`C:\\Users\\<USER>\\...`, `<DRIVE_PATH>\\...`, rclone path, etc.) with placeholders such as `<USER>`, `<PROJECT_ROOT>`, `<DRIVE_PATH>`. Remove secrets like API keys, tokens, passwords and e-mail; put an empty `.env.example` (or `config.example.*`) template in their place. Add `.env`, token and similar files to `.gitignore`. If the tool needs to keep working, change hard-coded keys to read from environment variables/`.env`. Before pushing, scan the files for leftovers (username, `C:\\Users\\`, token, key, `.env`).",
            "subhead": null
          },
          {
            "text": "- **Later versions (automatic):** After the first release, automatically commit + push every verified change; don't ask for approval again. On each release bump the version per semver (`v1.0.0` → `v1.1.0`, etc.), create a `vX.Y.Z` tag and publish a GitHub Release with short release notes. Follow this automatic flow unless the user says otherwise.",
            "subhead": null
          }
        ]
      },
      {
        "title": "## GitHub sharing UI rules template",
        "preamble": "When sharing a project on GitHub, apply these:",
        "items": [
          {
            "text": "1. **Language selector at the top:** Add a button-based language selector at the very top of the UI. The Turkish option includes the 🇹🇷 (Turkish flag) emoji. Clicking the button selects that language and applies it to the UI. Options: 🇹🇷 Türkçe and 🇬🇧 English.",
            "subhead": null
          },
          {
            "text": "2. **Telegram link at the bottom:** Add a link that looks like a button at the very bottom of the UI: `<TELEGRAM_LINK>` (e.g. `https://t.me/your_channel`).",
            "subhead": null
          },
          {
            "text": "3. **Emoji usage:** Add meaningful and sparing emoji; don't overdo it or put emoji everywhere.",
            "subhead": null
          },
          {
            "text": "4. **Keep setup simple:** No complicated commands or long installation steps. Prefer \"click-and-run\" / no-install setups where possible; decide based on the project and its target user.",
            "subhead": null
          },
          {
            "text": "5. **Vibecoding note:** Add a short note at the bottom of the shared text (e.g. README) saying the project was made with vibecoding.",
            "subhead": null
          },
          {
            "text": "6. **UI screenshots:** If the tool has a visible UI, make sure to add its screenshots/preview images to the GitHub repo (e.g. under `docs/` or `assets/`) and show them in the README.",
            "subhead": null
          },
          {
            "text": "- Follow the existing project structure, file organization and code style; don't rewrite unnecessarily.",
            "subhead": "### Implementation notes"
          },
          {
            "text": "- Language selection must cover all visible UI text (static and dynamic), not just buttons.",
            "subhead": "### Implementation notes"
          },
          {
            "text": "- If possible store the user's preference in the browser and update the page's `lang` attribute according to the chosen language.",
            "subhead": "### Implementation notes"
          },
          {
            "text": "- After the change, run the project's existing build/test commands if any and verify.",
            "subhead": "### Implementation notes"
          }
        ]
      },
      {
        "title": "## Browser usage (all chats)",
        "preamble": "",
        "items": [
          {
            "text": "- If Chrome is open, **don't close it**; leave tabs, windows and sessions as they are. Whatever the current state is, keep it.",
            "subhead": null
          },
          {
            "text": "- If you need to do something in the browser, do it **in your own new tab**; when done, close **only that tab**.",
            "subhead": null
          },
          {
            "text": "- Don't navigate, close, refresh, or redirect the user's tabs. Don't touch them unless there's an exception (error, frozen page, explicit user request).",
            "subhead": null
          },
          {
            "text": "- If Chrome is closed, no need to open it; don't start the browser on your own unless the user asks otherwise.",
            "subhead": null
          }
        ]
      }
    ]
  }
};
