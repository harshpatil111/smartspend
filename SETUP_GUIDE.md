# Quick Setup Guide

## 🚀 Quick Start

### Backend Setup (5 minutes)

1. **Navigate to backend directory**
   ```bash
   cd smartspend
   ```

2. **Activate virtual environment**
   ```bash
   # Windows
   ..\venv\Scripts\activate
   
   # macOS/Linux
   source ../venv/bin/activate
   ```

3. **Install dependencies** (if not already installed)
   ```bash
   pip install -r requirements.txt
   ```

4. **Create `.env` file** in `smartspend` directory:
   ```env
   SECRET_KEY=django-insecure-your-secret-key-here-change-in-production
   DEBUG=True
   DB_NAME=smartspend_db
   DB_USER=postgres
   DB_PASSWORD=your_password
   DB_HOST=localhost
   DB_PORT=5432
   GROQ_API_KEY=your-groq-api-key-here
   ```

5. **Run migrations**
   ```bash
   python manage.py migrate
   ```

6. **Start server**
   ```bash
   python manage.py runserver
   ```

Backend will run on `http://localhost:8000`

---

### Frontend Setup (3 minutes)

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

Frontend will run on `http://localhost:3000`

---

## 🔐 Test Login

Use these credentials to test the application:

```
Email: test@gmail.com
Password: test1234
```

If the account doesn't exist, register a new account with these credentials.

---

## 📝 First Steps After Setup

1. **Register/Login** - Create an account or use test credentials
2. **Add Expenses** - Go to Expenses page and add some expenses
3. **Set Budgets** - Create budgets for different categories
4. **View Dashboard** - See your financial overview with charts
5. **Generate AI Insights** - Get AI-powered financial advice
6. **View Reports** - Check monthly reports with AI analysis

---

## 🐛 Troubleshooting

### Backend Issues

**Database Connection Error:**
- Make sure PostgreSQL is running
- Check database credentials in `.env` file
- Verify database exists: `createdb smartspend_db`

**Migration Errors:**
```bash
python manage.py makemigrations
python manage.py migrate
```

**Module Not Found:**
```bash
pip install -r requirements.txt
```

### Frontend Issues

**Port Already in Use:**
- Change port in `vite.config.js` or kill the process using port 3000

**API Connection Error:**
- Verify backend is running on `http://localhost:8000`
- Check CORS settings in Django settings
- Check browser console for detailed errors

**Build Errors:**
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 🔧 Environment Variables

### Backend (.env)
- `SECRET_KEY` - Django secret key (required)
- `DEBUG` - Set to `True` for development
- `DB_NAME` - PostgreSQL database name
- `DB_USER` - PostgreSQL username
- `DB_PASSWORD` - PostgreSQL password
- `DB_HOST` - Database host (usually `localhost`)
- `DB_PORT` - Database port (usually `5432`)
- `GROQ_API_KEY` - Your Groq API key (required for AI features)

### Frontend
- No environment variables needed for development
- API base URL is configured in `vite.config.js`

---

## 📚 Next Steps

- Read the full [README.md](./README.md) for detailed documentation
- Check [API_COLLECTIONS.md](./API_COLLECTIONS.md) for API endpoints
- Explore the codebase to understand the architecture
- Customize the UI and add your own features

---

**Happy Coding! 🎉**

