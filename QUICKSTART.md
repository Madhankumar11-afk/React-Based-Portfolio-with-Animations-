# Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies

**Important:** Run these commands from the root directory (`C:\protfolio`), not from the client folder!

**Option A: Install everything at once (from root directory)**
```bash
# Make sure you're in C:\protfolio (root directory)
npm run install-all
```

**Option B: Install separately**
```bash
# Frontend (from root directory)
cd client
npm install

# Backend (from root directory)
cd ../server
npm install
```

### 2. Start the Backend Server

Open Terminal 1:
```bash
cd server
npm run dev
```

The server will start on `http://localhost:5000`

### 3. Start the Frontend

Open Terminal 2:
```bash
cd client
npm run dev
```

The frontend will start on `http://localhost:5173`

## ✅ That's it!

Open your browser and navigate to `http://localhost:5173` to see your portfolio!

## 📝 Next Steps

1. **Customize your information:**
   - Edit `client/src/components/Hero.jsx` - Update your name
   - Edit `client/src/components/About.jsx` - Update your bio
   - Edit `client/src/components/Contact.jsx` - Update contact details
   - Edit `server/server.js` - Update projects array

2. **Add your projects:**
   - Edit the `projects` array in `server/server.js`
   - Add your project images, descriptions, and links

3. **Customize colors:**
   - Edit CSS files in `client/src/components/` to match your brand

## 🐛 Troubleshooting

- **Port already in use?** Change the port in `server/server.js` or let Vite auto-select
- **CORS errors?** Make sure backend is running before frontend
- **API not working?** Check browser console and ensure backend is on port 5000

## 📚 More Info

See `README.md` for detailed documentation.
