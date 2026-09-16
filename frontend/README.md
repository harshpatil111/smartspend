# Frontend Setup & Preview Guide

## 🚀 Quick Start

### Step 1: Install Dependencies

First, make sure you're in the frontend directory:

```bash
cd frontend
```

Then install all dependencies (this includes Tailwind CSS):

```bash
npm install
```

This will install:
- React and React DOM
- Tailwind CSS and PostCSS
- Recharts for charts
- Lucide React for icons
- Axios for API calls
- And all other dependencies

### Step 2: Start Development Server

```bash
npm run dev
```

### Step 3: Open in Browser

After running `npm run dev`, you'll see output like:

```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

**Open your browser and go to:**
```
http://localhost:3000
```

## 🎨 CSS Loading Check

### Verify Tailwind CSS is Working

1. **Check Browser Console:**
   - Open Developer Tools (F12)
   - Go to Console tab
   - Look for any CSS-related errors

2. **Check Network Tab:**
   - Open Developer Tools (F12)
   - Go to Network tab
   - Refresh page
   - Look for `index.css` file loading (should show 200 status)

3. **Visual Check:**
   - The login page should have a purple gradient background
   - Buttons should have gradient colors (indigo to purple)
   - Text should be properly styled

### If CSS is Not Loading:

1. **Clear node_modules and reinstall:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **Check PostCSS config:**
   - File: `postcss.config.js` should exist
   - Should contain tailwindcss and autoprefixer

3. **Check Tailwind config:**
   - File: `tailwind.config.js` should exist
   - Content paths should include `./src/**/*.{js,ts,jsx,tsx}`

4. **Verify index.css:**
   - File: `src/index.css`
   - Should have `@tailwind` directives at the top

## 📍 URLs

### Development URLs:
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8000

### Preview URLs:
- **Login Page:** http://localhost:3000/login
- **Register Page:** http://localhost:3000/register
- **Dashboard:** http://localhost:3000/ (after login)
- **Expenses:** http://localhost:3000/expenses
- **Budgets:** http://localhost:3000/budgets
- **AI Insights:** http://localhost:3000/ai-insights
- **Reports:** http://localhost:3000/reports
- **Profile:** http://localhost:3000/profile

## 🔧 Troubleshooting

### Issue: CSS not loading / Styles not applying

**Solution 1: Reinstall dependencies**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

**Solution 2: Check if Vite is processing CSS**
- Open browser DevTools
- Check if `index.css` is loaded in Network tab
- Check Console for errors

**Solution 3: Verify file structure**
```
frontend/
├── src/
│   ├── index.css (must have @tailwind directives)
│   └── main.jsx (must import './index.css')
├── postcss.config.js (must exist)
├── tailwind.config.js (must exist)
└── package.json (must have tailwindcss in devDependencies)
```

### Issue: Port 3000 already in use

**Solution:** Change port in `vite.config.js`:
```js
server: {
  port: 3001, // Change to any available port
}
```

### Issue: API connection errors

**Solution:** Make sure backend is running on port 8000:
```bash
cd smartspend
python manage.py runserver
```

## 🎯 Testing CSS is Working

1. Open http://localhost:3000/login
2. You should see:
   - Purple gradient background
   - White card with rounded corners
   - Styled input fields
   - Gradient buttons (indigo to purple)
   - Icons next to inputs

If you see unstyled HTML, CSS is not loading properly.

## 📦 Build for Production

```bash
npm run build
```

This creates a `dist` folder with optimized production files.

To preview production build:
```bash
npm run preview
```

## ✅ Checklist

Before running, make sure:
- [ ] Node.js is installed (v16+)
- [ ] npm is installed
- [ ] All dependencies are installed (`npm install`)
- [ ] Backend is running on port 8000
- [ ] No port conflicts

## 🆘 Still Having Issues?

1. Check browser console for errors
2. Check terminal for build errors
3. Verify all config files exist
4. Try clearing browser cache
5. Restart the dev server

---

**Need help? Check the main README.md in the root directory.**

