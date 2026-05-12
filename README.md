# 🎮 GameDev Academy — Kurulum Rehberi

## Klasör Yapısı
```
gamedev-site/
├── public/
│   └── index.html        ← Ana site dosyası
├── netlify/
│   └── functions/
│       └── claude.js     ← Güvenli AI backend
├── netlify.toml          ← Netlify ayarları
└── README.md
```

---

## 🚀 Adım Adım Yayınlama

### 1. Anthropic API Key Al (ÜCRETSİZ deneme kredisi var)
1. https://console.anthropic.com adresine git
2. Hesap aç (Google ile giriş yapabilirsin)
3. Sol menüden **API Keys** → **Create Key**
4. Key'i kopyala, bir yere kaydet (`sk-ant-...` ile başlar)

---

### 2. GitHub'a Yükle
1. https://github.com → Hesap aç (ücretsiz)
2. **New Repository** → İsim: `gamedev-academy` → Public → Create
3. Bilgisayarında bu klasörü GitHub Desktop veya şu komutlarla yükle:
```bash
cd gamedev-site
git init
git add .
git commit -m "ilk yükleme"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADIN/gamedev-academy.git
git push -u origin main
```

---

### 3. Netlify'a Bağla (ÜCRETSİZ)
1. https://netlify.com → **Sign up with GitHub**
2. **Add new site** → **Import an existing project**
3. GitHub'ı seç → `gamedev-academy` reposunu seç
4. Build settings otomatik gelir (netlify.toml sayesinde)
5. **Deploy site** tıkla

---

### 4. API Key'i Güvenli Ekle ⚠️
Bu adım çok önemli — key'i asla kod içine yazma!

1. Netlify dashboard → Sitenin sayfası
2. **Site configuration** → **Environment variables**
3. **Add a variable** tıkla:
   - Key: `ANTHROPIC_API_KEY`
   - Value: `sk-ant-...` (kopyaladığın key)
4. **Save** → **Trigger deploy**

---

### 5. Bitti! 🎉
Netlify sana şöyle bir link verir:
`https://gamedev-academy-xyz.netlify.app`

İstersen **Site settings → Domain** kısmından özel domain bağlayabilirsin.

---

## 💰 Maliyet
| Servis | Ücret |
|--------|-------|
| GitHub | Ücretsiz |
| Netlify | Ücretsiz (ayda 125k istek) |
| Anthropic API | $5 başlangıç kredisi, sonra kullandığın kadar |

Claude Haiku modeli çok ucuz: 1000 öğrenci sorusu yaklaşık **$0.10** tutar.

---

## ❓ Sorun Yaşarsan
- Netlify Functions logları: **Functions** sekmesinden izle
- API hatası alıyorsan: Environment variable doğru girildi mi kontrol et
- Site açılmıyorsa: Deploy log'una bak
