# opencode-ajan-kurallari

🇹🇷 **Türkçe** | 🇬🇧 [English](README.en.md)

Yapay zeka kodlama ajanları (OpenCode, Claude Code, Codex, Cursor vb.) için **genel çalışma kuralları** şablonu. `AGENTS.md` dosyasını kendi kullanımına göre düzenleyip kopyalayabilirsin.

## İçindekiler

- [Web aracı (tıkla-kopyala)](#web-aracı-tıkla-kopyala)
- [Ne işe yarar?](#ne-işe-yarar)
- [Kullanım](#kullanım)
- [Dosyalar](#dosyalar)
- [Lisans](#lisans)

## Web aracı (tıkla-kopyala)

Dosya indirmek istemeyenler için: **https://balyiyen.github.io/opencode-ajan-kurallari/**

- Maddeleri kutularla aç/kapat; sonuç kutusuna **yalnızca seçtiğin maddeler** yazılır.
- **📋 Kopyala** butonuna bas, `~/.config/opencode/AGENTS.md` dosyasına yapıştır. İstersen **⬇️ AGENTS.md** olarak indir.
- Hepsini almak zorunda değilsin; bölüm kutusu bölümün tamamını açar/kapatır, tek tek maddeleri de kapatabilirsin.

![Web aracı ekran görüntüsü](docs/assets/web-araci.png)

## Ne işe yarar?

Bu kurallar ajanın her sohbette okuduğu `AGENTS.md` dosyasına eklenerek ajanın **nasıl araştıracağını, nasıl soru soracağını, neyi nasıl sileceğini ve değişikliği nasıl doğrulayacağını** netleştirir.

- **Çalışma yaklaşımı: önce araştır, sonra uygula** — Hata çözmeden önce internetten araştırma, kaynak uydurmama, riskli işlemde kullanıcıya sorma.
- **Yeni proje/iş öncesi: tekrar yapma kontrolü** — Yeni bir şey önermeden önce mevcut çözümü kontrol etme; boşuna yeniden yaptırmama.
- **Soru sorma ve karar alma** — Belirsizlikte tahmin yerine şıklı soru sorma, kapsamı netleştirme, kural eklemeden önce emin olma.
- **Dil ve iletişim** — Kısa ve net yanıt, ölçülü emoji, dürüst raporlama, kopyalanabilir tam komut.
- **Görsel/medya alt ajanları (gorsel-*)** — Ana model görseli okuyamadığında veya yetersiz kaldığında görsel alt ajan havuzunu sırayla kullanma; yalnızca görsel/medya işleri.
- **Paylaşımda ve örnek görsellerde kişisel veri** — GitHub/grup/kanal paylaşımlarında ve test görsellerinde gerçek kişisel veri kullanmama; sohbetten gelen isim/kullanıcı adlarını izinsiz örnek yapmama, yer tutucu/maskeleme kullanma.
- **GitHub'a paylaşım ve otomatik sürüm güncellemesi** — Kişisel veri/API temizliği; ilk paylaşımda onay (profil tablosuna ekleme dahil), sonraki sürümlerde otomatik push + sürüm etiketi/Release.
- **Dosya ve silme güvenliği** — Çöp kutusuna taşıma (kalıcı silme yasak), uygulamayı onayla ve normal yoldan kaldırma, yedekleme.
- **Doğrulama ve test** — Değişiklikten sonra build/test/lint çalıştırma, sözdizimi kontrolü, görsel doğrulama.
- **GitHub paylaşımı arayüz kuralları şablonu** — GitHub paylaşımında dil seçici, Telegram butonu, sade kurulum, vibecoding notu, ekran görüntüleri.
- **Tarayıcı kullanımı** — Kullanıcının Chrome sekmelerine dokunmama; kendi sekmende çalışıp kapatma.

## Kullanım

1. **En kolay yol:** [Web aracı](https://balyiyen.github.io/opencode-ajan-kurallari/) üzerinden istediğin maddeleri seç, **📋 Kopyala**'ya bas (veya **⬇️ AGENTS.md** olarak indir).
2. **Global kullanım:** Kopyaladığın içeriği `~/.config/opencode/AGENTS.md` (Windows: `%USERPROFILE%\.config\opencode\AGENTS.md`) olarak kaydet; OpenCode her sohbette okur. (Dosyayı indirdiysen bu dosyayı aynı yola koy.)
3. **Proje bazlı:** Proje köküne `AGENTS.md` olarak koy.
4. Kişisel/makineye özel kurallar için `examples/` içindeki yer tutuculu örnekleri doldurup `AGENTS.md`'ye ekle.

## Dosyalar

- `AGENTS.md` — Türkçe genel kurallar (OpenCode için `~/.config/opencode/AGENTS.md` olarak kopyala)
- `AGENTS.en.md` — İngilizce sürüm
- `README.md` — Bu dosya (Türkçe)
- `README.en.md` — İngilizce README
- `docs/` — Web aracı (GitHub Pages: tıkla-kopyala) + `docs/assets/` ekran görüntüleri
- `examples/kisisel-ornekler.md` — Yer tutuculu kişisel kural örnekleri (Türkçe)
- `examples/personal-examples.en.md` — Yer tutuculu kişisel kural örnekleri (İngilizce)
- `LICENSE` — MIT lisansı

## Lisans

Bu kurallar **MIT** lisansı ile paylaşıma açıktır — ayrıntılar için [LICENSE](LICENSE).

---

[![Telegram](https://img.shields.io/badge/Telegram-@yeb__dbm-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/yeb_dbm)

> 🤖 Bu proje **vibecoding** ile hazırlanmıştır.
