# 🚀 Quick Start - CSS Loading & Preview URL

## ⚠️ IMPORTANT: CSS Not Loading?

**The issue is:** Dependencies are not installed yet!

## ✅ Solution (3 Steps):

### Step 1: Install Dependencies
Open PowerShell in the `frontend` folder and run:

```powershell
cd C:\Users\Hp\smartspend-backend\frontend
npm install
```

**Wait for it to finish** (takes 2-3 minutes)

### Step 2: Start the Server
```powershell
npm run dev
```

### Step 3: Open Browser
You'll see this output:
```
➜  Local:   http://localhost:3000/
```

**Open this URL in your browser:**
```
http://localhost:3000
```

## 🎨 Preview URLs

Once the server is running, you can access:

| Page | URL |
|------|-----|
| **Login Page** | http://localhost:3000/login |
| **Register** | http://localhost:3000/register |
| **Dashboard** | http://localhost:3000/ |
| **Expenses** | http://localhost:3000/expenses |
| **Budgets** | http://localhost:3000/budgets |
| **AI Insights** | http://localhost:3000/ai-insights |
| **Monthly Reports** | http://localhost:3000/reports |
| **Profile** | http://localhost:3000/profile |

## 🔍 How to Check if CSS is Loading

### Visual Check:
1. Go to http://localhost:3000/login
2. **If CSS is working:** You'll see:
   - ✅ Purple gradient background
   - ✅ White card with rounded corners and shadow
   - ✅ Styled input fields with icons
   - ✅ Beautiful gradient buttons

3. **If CSS is NOT working:** You'll see:
   - ❌ Plain white background
   - ❌ No styling
   - ❌ Basic HTML only

### Browser Console Check:
1. Press **F12** in browser
2. Go to **Console** tab
3. Look for errors (red text)
4. Go to **Network** tab
5. Refresh page
6. Look for `index.css` - should show **200** status

## 🐛 Troubleshooting

### If CSS still not loading after npm install:

1. **Stop the server** (Press Ctrl+C in terminal)

2. **Clean reinstall:**
   ```powershell
   Remove-Item -Recurse -Force node_modules
   Remove-Item package-lock.json
   npm install
   ```

3. **Restart server:**
   ```powershell
   npm run dev
   ```

### If port 3000 is busy:

Change port in `vite.config.js`:
```js
server: {
  port: 3001, // Change this
}
```

## 📋 Complete Setup Checklist

- [ ] Navigate to frontend folder
- [ ] Run `npm install` (wait for completion)
- [ ] Run `npm run dev`
- [ ] Open http://localhost:3000 in browser
- [ ] See styled login page (CSS working!)
- [ ] Backend running on http://localhost:8000

## 🎯 Test Login

After CSS is working and you can see the styled login page:

```
Email: test@gmail.com
Password: test1234
```

---

## 📝 Summary

**Main URL:** http://localhost:3000

**CSS Issue Fix:** Run `npm install` first!

**All pages are accessible at:** http://localhost:3000/[page-name]

---

**Need more help?** Check `frontend/SETUP_WINDOWS.md` for detailed instructions.

