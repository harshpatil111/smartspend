# SmartSpend - AI-Powered Financial Management System

SmartSpend is a comprehensive fintech application that helps users manage their expenses, set budgets, and get AI-powered financial insights. The system uses Groq AI to provide intelligent financial advice and monthly reports.

## 🚀 Features

### Core Features
- **User Authentication**: Secure JWT-based authentication system
- **Expense Management**: Track and categorize all your expenses
- **Budget Management**: Set monthly budgets for different categories
- **AI-Powered Insights**: Get personalized financial advice using Groq AI
- **Monthly Reports**: Generate detailed monthly financial reports with AI analysis
- **Analytics Dashboard**: Visualize spending patterns with charts and graphs
- **Category-wise Distribution**: View expenses broken down by categories

### Frontend Features
- **Modern UI**: Beautiful, responsive design with gradient themes
- **Interactive Charts**: Pie charts and bar charts for data visualization
- **Real-time Updates**: Live data synchronization with backend
- **AI Chat Interface**: Conversational AI advisor for financial questions
- **Month Navigation**: Easy navigation between monthly reports

## 📋 Prerequisites

- Python 3.8+
- Node.js 16+
- PostgreSQL 12+
- Groq API Key (Get one from [Groq](https://console.groq.com/))

## 🛠️ Installation

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd smartspend-backend
   ```

2. **Create and activate virtual environment**
   ```bash
   python -m venv venv
   # On Windows
   venv\Scripts\activate
   # On macOS/Linux
   source venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   cd smartspend
   pip install -r requirements.txt
   ```

4. **Create `.env` file in the `smartspend` directory**
   ```env
   SECRET_KEY=your-secret-key-here
   DEBUG=True
   DB_NAME=smartspend_db
   DB_USER=postgres
   DB_PASSWORD=your-db-password
   DB_HOST=localhost
   DB_PORT=5432
   GROQ_API_KEY=your-groq-api-key
   ```

5. **Run migrations**
   ```bash
   python manage.py migrate
   ```

6. **Create superuser (optional)**
   ```bash
   python manage.py createsuperuser
   ```

7. **Run the development server**
   ```bash
   python manage.py runserver
   ```

The backend will be available at `http://localhost:8000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:3000`

## 🔐 Test Credentials

For testing purposes, you can use the following credentials:

```
Email: test@gmail.com
Password: test1234
```

## 📁 Project Structure

```
smartspend-backend/
├── smartspend/
│   ├── ai_engine/          # AI insights and reports
│   ├── analytics/          # Analytics and summaries
│   ├── budgets/            # Budget management
│   ├── expenses/           # Expense tracking
│   ├── users/              # User authentication
│   └── smartspend/         # Django settings
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── contexts/       # React contexts
│   │   ├── pages/          # Page components
│   │   └── services/       # API services
│   └── public/
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/users/register/` - Register a new user
- `POST /api/users/login/` - Login and get JWT tokens
- `POST /api/users/token/refresh/` - Refresh access token

### Expenses
- `GET /api/expenses/` - List all expenses (authenticated)
- `POST /api/expenses/` - Create a new expense
- `GET /api/expenses/{id}/` - Get expense details
- `PUT /api/expenses/{id}/` - Update an expense
- `DELETE /api/expenses/{id}/` - Delete an expense

### Budgets
- `GET /api/budgets/` - List all budgets (authenticated)
- `POST /api/budgets/` - Create a new budget

### Analytics
- `GET /api/analytics/monthly-summary/?month={month}&year={year}` - Get monthly summary

### AI Engine
- `POST /api/ai/insights/` - Generate AI spending insights
- `POST /api/ai/chat/` - Chat with AI financial advisor
- `POST /api/ai/monthly-report/` - Generate monthly AI report

For detailed API documentation, see [API_COLLECTIONS.md](./API_COLLECTIONS.md)

## 🎨 Frontend Pages

1. **Dashboard** (`/`) - Overview of finances with charts and summaries
2. **Expenses** (`/expenses`) - Manage and track expenses
3. **Budgets** (`/budgets`) - Set and manage monthly budgets
4. **AI Insights** (`/ai-insights`) - AI-powered financial advice and chat
5. **Monthly Reports** (`/reports`) - View and generate monthly reports
6. **Profile** (`/profile`) - User profile and settings

## 🔧 Configuration

### Backend Configuration

The backend uses environment variables for configuration. Key settings:

- `SECRET_KEY`: Django secret key
- `DEBUG`: Set to `True` for development
- `DB_*`: PostgreSQL database configuration
- `GROQ_API_KEY`: Your Groq API key for AI features

### Frontend Configuration

The frontend is configured to proxy API requests to `http://localhost:8000`. You can modify this in `vite.config.js`.

## 🧪 Testing

### Backend Tests
```bash
cd smartspend
python manage.py test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 📊 Database Models

### User
- Email (unique)
- Full name
- Monthly income
- Savings goal

### Expense
- User (ForeignKey)
- Amount
- Category (ForeignKey)
- Description
- Payment mode (cash, upi, card, netbanking)
- Expense date

### Budget
- User (ForeignKey)
- Category (ForeignKey)
- Monthly limit
- Month
- Year

### AIInsight
- User (ForeignKey)
- Total expense
- Top category
- AI response
- Created timestamp

### MonthlyAIReport
- User (ForeignKey)
- Month
- Year
- Total expense
- Top category
- AI summary

## 🤖 AI Integration

The application uses Groq AI (Llama 3.3 70B model) for:
- Generating financial insights based on spending patterns
- Providing personalized financial advice through chat
- Creating comprehensive monthly reports with analysis and suggestions

## 🚀 Deployment

### Backend Deployment

1. Set `DEBUG=False` in production
2. Configure proper `ALLOWED_HOSTS`
3. Use a production-grade database
4. Set up proper static file serving
5. Use environment variables for sensitive data

### Frontend Deployment

1. Build the production bundle:
   ```bash
   npm run build
   ```

2. Serve the `dist` folder using a web server (nginx, Apache, etc.)

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For support, email support@smartspend.com or create an issue in the repository.

## 🎯 Future Enhancements

- [ ] Export reports to PDF
- [ ] Email notifications for budget alerts
- [ ] Mobile app (React Native)
- [ ] Multi-currency support
- [ ] Recurring expenses
- [ ] Financial goals tracking
- [ ] Investment tracking
- [ ] Bill reminders

## 🙏 Acknowledgments

- Groq AI for providing the AI capabilities
- Django REST Framework for the robust API
- React and Vite for the modern frontend
- Recharts for beautiful data visualizations

---

**Made with ❤️ for better financial management**

