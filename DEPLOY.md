# 🚀 DEPLOYMENT GUIDE - La Otra Sala Web App

## ✅ Pre-Deploy Checklist

Before deploying, make sure:

- [ ] Update WhatsApp number in `public/data.json`
- [ ] Update email in `public/data.json`
- [ ] Update address in `public/data.json`
- [ ] Update hours in `public/data.json`
- [ ] Review all text content
- [ ] Test on mobile devices
- [ ] Test all sections navigation
- [ ] Test chat functionality

---

## 🚢 Deploy to Vercel (Recommended)

### Step 1: Push to GitHub

```bash
# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "La Otra Sala Web App - Complete"

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/la-otra-sala-webapp.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Import Project"
3. Select your GitHub repo
4. Framework: **Next.js** (auto-detected)
5. Click "Deploy"

**Done! 🎉** Your app is live!

### Step 3: Configure Domain (Optional)

1. Go to Project Settings → Domains
2. Add your custom domain (e.g., `laotrasala.com`)
3. Follow DNS configuration instructions
4. Wait for propagation (~5-10 minutes)

---

## 🔧 Environment Variables

If using real AI later, add in Vercel dashboard:

```
OPENAI_API_KEY=sk-your-key-here
```

---

## 📱 PWA Installation

After deployment, users can:

### Desktop
1. Visit site in Chrome/Edge
2. Click install icon in address bar
3. App installs to desktop

### Mobile
1. Visit site in mobile browser
2. Tap "Share" → "Add to Home Screen"
3. Icon appears on home screen

---

## 🎯 Post-Deploy Testing

Test these on live site:

- [ ] All sections load correctly
- [ ] Sidebar navigation works
- [ ] Mobile bottom nav works
- [ ] Chat sends messages
- [ ] WhatsApp links work
- [ ] Images load correctly
- [ ] Hover insights appear (desktop)
- [ ] Smooth animations
- [ ] PWA install prompt appears

---

## 🔄 Future Updates

To update the live site:

```bash
# Make changes locally
# Test with: npm run dev

# Commit and push
git add .
git commit -m "Your update description"
git push

# Vercel auto-deploys! ✨
```

---

## 📊 Analytics (Optional)

### Add Google Analytics

1. Get GA4 tracking ID
2. Add to `app/layout.js`:

```javascript
import Script from 'next/script';

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX');
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
```

---

## 🐛 Common Issues

### "Module not found" errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### Images not loading on Vercel
- Check images are in `/public/images/`
- Verify paths start with `/images/...`
- Check file names are correct (case-sensitive)

### Build failing
- Run `npm run build` locally first
- Fix any errors shown
- Commit and push

---

## 🎨 Customization After Deploy

You can update live without redeploying by editing:

### In Vercel Dashboard → Storage
- Images in CDN
- JSON data files

### Or redeploy
- Edit locally
- Push to GitHub
- Auto-redeploys

---

## 📱 Share Your App

### QR Code
Generate QR code for your URL:
- Use [qr-code-generator.com](https://www.qr-code-generator.com/)
- Print for evento del 22 marzo!

### Social Media
Share:
- "No es solo un espacio 🌟"
- "Es la otra sala de tu casa"
- Link to your app

---

## 🚀 Launch Day Checklist

- [ ] App deployed successfully
- [ ] Custom domain configured (if using)
- [ ] All links tested
- [ ] WhatsApp number correct
- [ ] QR code generated and printed
- [ ] Social media posts ready
- [ ] Team trained on features
- [ ] Backup plan if issues

---

## 🎉 You're Live!

Your web app is now available 24/7 at:
**https://your-domain.com**

¡Felicidades! 🎊

---

**Need help?** Create an issue or contact support.
