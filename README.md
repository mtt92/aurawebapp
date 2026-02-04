# 🌟 La Otra Sala - Web App Completa

> **No es solo un espacio. Es la otra sala de tu casa, de tu cabeza.**

Una web app completa para el coworking creativo La Otra Sala en Barcelona.

---

## ✨ Features

### 🎯 Core Features
- ✅ **App-Style Navigation** - Sidebar persistente (desktop) / Bottom nav (mobile)
- ✅ **6 Secciones Completas** - Home, Espacios, Eventos, Chat, Cuenta, Sobre
- ✅ **Aura AI Chat** - Asistente virtual contextual
- ✅ **Design Auténtico** - Basado en brand images de La Otra Sala
- ✅ **Responsive Perfecto** - Mobile-first design
- ✅ **Smooth Transitions** - Framer Motion animations
- ✅ **PWA Ready** - Installable como app nativa

### 🎨 Design System
- **Typography**: Roboto Condensed (títulos), Inter (body), Caveat (handwritten)
- **Colors**: Orange (#C85826), Cream (#F3E9D4), Green (#036147), Pink (#DDBACB)
- **Brand Elements**: Wavy lines signature, ES... sections, subtle image backgrounds
- **Interactions**: Hover insights, contextual chat, smooth page transitions

---

## 📱 Sections

### 1. 🏠 **Home / Dashboard**
- Hero con filosofía "No es solo un espacio"
- Quick actions (Chat, Espacios, Eventos)
- Preview próximos eventos
- ES CREATIVIDAD / EXPRESIÓN / COMUNIDAD cards

### 2. 💡 **Espacios**
- **ES CREATIVIDAD**: Coworking plans (Residents, Flex, Daily, 10-Day)
- **ES EXPRESIÓN**: Spaces (Meeting Room, Photo/Video Studio)
- Hover insights con AI bubble
- Click → Chat contextual

### 3. 📅 **Eventos**
- **ES AMIGXS**: Weekly events (Yoga, Workshops)
- **ES COMUNIDAD**: Special events (Artist Market)
- Hover insights
- Click → Chat contextual

### 4. 💬 **Chat con Aura**
- Full-screen chat interface
- Context-aware AI responses
- Mock responses (ready for OpenAI)
- WhatsApp CTA integration

### 5. 👤 **Mi Cuenta**
- Coming soon placeholder
- Preview features (Reservas, Facturación, Preferencias)
- Future: User authentication

### 6. ℹ️ **Sobre Nosotros**
- Filosofía completa
- Contact info (Location, Hours, Email)
- WhatsApp integration
- Image gallery

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📦 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **React**: 18.3
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **State**: Zustand
- **Icons**: Lucide React
- **AI**: Mock responses (OpenAI ready)

---

## 🗂️ Project Structure

```
app/
├── api/
│   └── chat/route.js          # Chat API endpoint
├── components/
│   ├── Sidebar.js             # App navigation
│   └── WavyLine.js            # Brand signature elements
├── sections/
│   ├── HomeSection.js         # Dashboard
│   ├── EspaciosSection.js     # Services
│   ├── EventosSection.js      # Events
│   ├── ChatSection.js         # AI Chat
│   ├── CuentaSection.js       # Account
│   └── SobreSection.js        # About
├── store/
│   └── useStore.js            # Global state (Zustand)
├── layout.js                  # Root layout
├── page.js                    # Main app router
└── globals.css                # Global styles

public/
├── images/                    # Brand images
├── data.json                  # Services & events data
├── insights.json              # AI insights per item
└── manifest.json              # PWA manifest
```

---

## 🎨 Customization

### Update Services/Events
Edit `public/data.json`:
```json
{
  "services": {
    "coworking": [...],
    "spaces": [...]
  },
  "events": {
    "weekly": [...],
    "special": [...]
  }
}
```

### Update AI Insights
Edit `public/insights.json`:
```json
{
  "services": {
    "residents": {
      "insight": "Your custom insight...",
      "tone": "welcoming",
      "color": "orange"
    }
  }
}
```

### Activate Real AI
Replace mock responses in `app/api/chat/route.js` with OpenAI API:
```javascript
const response = await openai.chat.completions.create({
  model: "gpt-4",
  messages: [...]
});
```

---

## 📱 PWA Installation

### Desktop (Chrome/Edge)
1. Visit the site
2. Click install icon in address bar
3. App installs to system

### Mobile (iOS/Android)
1. Visit site in browser
2. "Add to Home Screen"
3. Icon appears on home screen
4. Opens fullscreen like native app

---

## 🔧 Configuration

### Contact Info
Update `public/data.json`:
```json
{
  "contact": {
    "whatsapp": "+34123456789",
    "email": "hola@laotrasala.com",
    "address": "Barcelona, Spain",
    "hours": "Mon-Fri: 9:00-20:00"
  }
}
```

### Brand Colors
Update `tailwind.config.js`:
```javascript
colors: {
  cream: '#F3E9D4',
  orange: '#C85826',
  pink: '#DDBACB',
  green: '#036147',
}
```

---

## 🚢 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production
vercel --prod
```

### Other Platforms
Build first:
```bash
npm run build
```

Deploy `/out` or `.next` folder depending on platform.

---

## 🎯 Roadmap

### Phase 1: ✅ DONE
- [x] Full web app structure
- [x] All 6 sections
- [x] Sidebar navigation
- [x] Chat with mock AI
- [x] Brand design integration
- [x] PWA manifest
- [x] Responsive design

### Phase 2: Future
- [ ] OpenAI integration (replace mock)
- [ ] User authentication
- [ ] Booking system
- [ ] Payment integration
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] Calendar sync
- [ ] Member portal

---

## 💡 Tips

### Navigation
- **Desktop**: Use sidebar to switch sections
- **Mobile**: Bottom nav (auto-adjusts)
- **Sections load instantly** (no page refresh)

### Chat
- Click any service/event → Opens chat with context
- Aura responds with relevant info
- WhatsApp integration for booking

### Design
- Images as **subtle backgrounds** (10% opacity + blur)
- **Text always readable** (gradient overlays)
- **Hover insights** on desktop
- **Click insights** on mobile

---

## 🐛 Troubleshooting

### Sidebar not showing
- Check `useStore` is imported
- Verify `isSidebarOpen` state
- Mobile: Click hamburger menu

### Images not loading
- Check `/public/images/` directory
- Verify image names match imports
- Check browser console for 404s

### Chat not responding
- Check `/api/chat/route.js` is present
- Verify API endpoint accessible
- Check browser network tab

---

## 📝 License

Proprietary - La Otra Sala © 2025

---

## 🤝 Support

**Questions?** Contact via:
- 💬 WhatsApp: +34123456789
- 📧 Email: hola@laotrasala.com

**Issues?** Check:
- Browser console for errors
- Network tab for failed requests
- Next.js documentation

---

**Built with ❤️ for La Otra Sala**

*No es solo un espacio. Es la otra sala de tu casa, de tu cabeza.*
