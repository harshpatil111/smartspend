import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'
import { 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Brain,
  FileText,
  ArrowRight,
  PieChart,
  BarChart3
} from 'lucide-react'
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts'

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6']

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalSpent: 0,
    categoryBreakdown: [],
    budgetStatus: [],
    recentExpenses: []
  })
  const [loading, setLoading] = useState(true)
  const currentDate = new Date()
  const currentMonth = currentDate.getMonth() + 1
  const currentYear = currentDate.getFullYear()

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      // Fetch monthly summary
      const summaryRes = await api.get(`/api/analytics/monthly-summary/?month=${currentMonth}&year=${currentYear}`)
      const summary = summaryRes.data

      // Fetch recent expenses
      const expensesRes = await api.get('/api/expenses/')
      const expenses = expensesRes.data.slice(0, 5)

      setStats({
        totalSpent: summary.total_spent || 0,
        categoryBreakdown: summary.category_breakdown || [],
        budgetStatus: summary.budget_status || [],
        recentExpenses: expenses || []
      })
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const topCategory = stats.categoryBreakdown[0] || { category__name: 'N/A', total: 0 }

  const statCards = [
    {
      title: 'Total Spent',
      value: `₹${stats.totalSpent.toLocaleString('en-IN')}`,
      icon: Wallet,
      color: 'from-blue-500 to-cyan-500',
      change: '+12%'
    },
    {
      title: 'Top Category',
      value: topCategory.category__name || 'N/A',
      icon: TrendingUp,
      color: 'from-purple-500 to-pink-500',
      amount: `₹${topCategory.total?.toLocaleString('en-IN') || 0}`
    },
    {
      title: 'Active Budgets',
      value: stats.budgetStatus.length,
      icon: DollarSign,
      color: 'from-green-500 to-emerald-500',
      change: `${stats.budgetStatus.filter(b => b.remaining > 0).length} active`
    },
    {
      title: 'This Month',
      value: `${currentDate.toLocaleString('default', { month: 'long' })} ${currentYear}`,
      icon: FileText,
      color: 'from-orange-500 to-red-500',
      change: 'Current period'
    }
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-600">Loading dashboard...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Financial Dashboard</h1>
          <p className="text-gray-600 mt-1">Overview of your financial activity</p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/ai-insights"
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-md"
          >
            <Brain size={20} />
            <span>AI Insights</span>
          </Link>
          <Link
            to="/reports"
            className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-all shadow-md border border-gray-200"
          >
            <FileText size={20} />
            <span>View Reports</span>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => {
          const Icon = card.icon
          return (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${card.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="text-white" size={24} />
                </div>
                {card.change && (
                  <span className="text-sm text-gray-500">{card.change}</span>
                )}
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">{card.title}</h3>
              <p className="text-2xl font-bold text-gray-800">{card.value}</p>
              {card.amount && (
                <p className="text-sm text-gray-500 mt-1">{card.amount}</p>
              )}
            </div>
          )
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Breakdown Pie Chart */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <PieChart className="text-indigo-600" size={24} />
            <h2 className="text-xl font-bold text-gray-800">Category Distribution</h2>
          </div>
          {stats.categoryBreakdown.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPieChart>
                <Pie
                  data={stats.categoryBreakdown.map(item => ({
                    name: item.category__name || 'Uncategorized',
                    value: parseFloat(item.total)
                  }))}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {stats.categoryBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `₹${value.toLocaleString('en-IN')}`} />
              </RechartsPieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-64 text-gray-500">
              No data available. Add expenses to see category breakdown.
            </div>
          )}
        </div>

        {/* Budget Status Bar Chart */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="text-purple-600" size={24} />
            <h2 className="text-xl font-bold text-gray-800">Budget Status</h2>
          </div>
          {stats.budgetStatus.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stats.budgetStatus}>
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip formatter={(value) => `₹${value.toLocaleString('en-IN')}`} />
                <Legend />
                <Bar dataKey="limit" fill="#8b5cf6" name="Budget Limit" />
                <Bar dataKey="spent" fill="#ec4899" name="Spent" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-64 text-gray-500">
              No budgets set. <Link to="/budgets" className="text-indigo-600 ml-1 hover:underline">Create one</Link>
            </div>
          )}
        </div>
      </div>

      {/* Recent Expenses */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">Recent Expenses</h2>
          <Link
            to="/expenses"
            className="flex items-center gap-1 text-indigo-600 hover:text-indigo-700 font-medium"
          >
            View All
            <ArrowRight size={16} />
          </Link>
        </div>
        {stats.recentExpenses.length > 0 ? (
          <div className="space-y-3">
            {stats.recentExpenses.map((expense) => (
              <div
                key={expense.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <Wallet className="text-white" size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{expense.description}</p>
                    <p className="text-sm text-gray-500">
                      {expense.category?.name || 'Uncategorized'} • {new Date(expense.expense_date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-800">₹{parseFloat(expense.amount).toLocaleString('en-IN')}</p>
                  <p className="text-xs text-gray-500 capitalize">{expense.payment_mode}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            No expenses yet. <Link to="/expenses" className="text-indigo-600 hover:underline">Add your first expense</Link>
          </div>
        )}
      </div>
    </div>
  )
}

