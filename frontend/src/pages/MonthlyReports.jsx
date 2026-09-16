import { useState, useEffect } from 'react'
import api from '../services/api'
import { FileText, ChevronLeft, ChevronRight, Calendar, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react'
import { format, subMonths, addMonths, startOfMonth, endOfMonth } from 'date-fns'

export default function MonthlyReports() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(false)
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    fetchReport()
  }, [currentDate])

  const fetchReport = async () => {
    setLoading(true)
    try {
      const month = currentDate.getMonth() + 1
      const year = currentDate.getFullYear()

      // Get monthly summary
      const summaryRes = await api.get(`/api/analytics/monthly-summary/?month=${month}&year=${year}`)
      const summary = summaryRes.data

      // Try to fetch existing report
      // Note: You might need to add a GET endpoint for monthly reports
      // For now, we'll just show the summary data
      setReport({
        month,
        year,
        total_expense: summary.total_spent || 0,
        top_category: summary.category_breakdown?.[0]?.category__name || 'N/A',
        category_breakdown: summary.category_breakdown || [],
        budget_status: summary.budget_status || [],
        ai_summary: null // Will be populated when generated
      })
    } catch (error) {
      console.error('Error fetching report:', error)
    } finally {
      setLoading(false)
    }
  }

  const generateAIReport = async () => {
    if (!report) return

    setGenerating(true)
    try {
      const response = await api.post('/api/ai/monthly-report/', {
        month: report.month,
        year: report.year,
        total_expense: report.total_expense,
        top_category: report.top_category
      })

      setReport({
        ...report,
        ai_summary: response.data.ai_summary
      })
    } catch (error) {
      console.error('Error generating report:', error)
      alert('Failed to generate AI report. Please try again.')
    } finally {
      setGenerating(false)
    }
  }

  const goToPreviousMonth = () => {
    setCurrentDate(subMonths(currentDate, 1))
  }

  const goToNextMonth = () => {
    setCurrentDate(addMonths(currentDate, 1))
  }

  const goToCurrentMonth = () => {
    setCurrentDate(new Date())
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-600">Loading report...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
            <FileText className="text-indigo-600" size={32} />
            Monthly Reports
          </h1>
          <p className="text-gray-600 mt-1">View and analyze your monthly financial reports</p>
        </div>
      </div>

      {/* Month Navigation */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={goToPreviousMonth}
            className="p-2 hover:bg-gray-100 rounded-lg transition-all"
          >
            <ChevronLeft size={24} className="text-gray-600" />
          </button>
          <div className="flex items-center gap-4">
            <Calendar className="text-indigo-600" size={24} />
            <h2 className="text-2xl font-bold text-gray-800">
              {format(currentDate, 'MMMM yyyy')}
            </h2>
            {format(currentDate, 'M-y') !== format(new Date(), 'M-y') && (
              <button
                onClick={goToCurrentMonth}
                className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
              >
                Go to Current Month
              </button>
            )}
          </div>
          <button
            onClick={goToNextMonth}
            disabled={format(currentDate, 'M-y') >= format(new Date(), 'M-y')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronRight size={24} className="text-gray-600" />
          </button>
        </div>

        {report && (
          <>
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg p-6 text-white">
                <p className="text-sm opacity-90 mb-1">Total Expense</p>
                <p className="text-3xl font-bold">₹{report.total_expense.toLocaleString('en-IN')}</p>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg p-6 text-white">
                <p className="text-sm opacity-90 mb-1">Top Category</p>
                <p className="text-2xl font-bold">{report.top_category}</p>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg p-6 text-white">
                <p className="text-sm opacity-90 mb-1">Categories</p>
                <p className="text-3xl font-bold">{report.category_breakdown.length}</p>
              </div>
            </div>

            {/* Category Breakdown */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Category Breakdown</h3>
              <div className="space-y-2">
                {report.category_breakdown.length > 0 ? (
                  report.category_breakdown.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: `hsl(${index * 60}, 70%, 50%)` }}></div>
                        <span className="font-medium text-gray-800">{item.category__name || 'Uncategorized'}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-gray-800">₹{parseFloat(item.total).toLocaleString('en-IN')}</span>
                        <span className="text-sm text-gray-500 ml-2">
                          ({((item.total / report.total_expense) * 100).toFixed(1)}%)
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-4">No expenses for this month</p>
                )}
              </div>
            </div>

            {/* Budget Status */}
            {report.budget_status.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Budget Status</h3>
                <div className="space-y-3">
                  {report.budget_status.map((budget, index) => {
                    const percentage = (budget.spent / budget.limit) * 100
                    const isOverBudget = budget.spent > budget.limit
                    return (
                      <div key={index} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold text-gray-800">{budget.category}</span>
                          <div className="flex items-center gap-2">
                            {isOverBudget ? (
                              <AlertCircle className="text-red-500" size={20} />
                            ) : (
                              <CheckCircle className="text-green-500" size={20} />
                            )}
                            <span className={`font-bold ${isOverBudget ? 'text-red-600' : 'text-green-600'}`}>
                              {isOverBudget ? 'Over Budget' : 'Within Budget'}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                          <span>Spent: ₹{budget.spent.toLocaleString('en-IN')}</span>
                          <span>Limit: ₹{budget.limit.toLocaleString('en-IN')}</span>
                          <span>Remaining: ₹{budget.remaining.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full transition-all ${
                              isOverBudget ? 'bg-red-500' : 'bg-green-500'
                            }`}
                            style={{ width: `${Math.min(percentage, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* AI Summary */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-800">AI-Generated Summary</h3>
                {!report.ai_summary && (
                  <button
                    onClick={generateAIReport}
                    disabled={generating}
                    className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all disabled:opacity-50 text-sm"
                  >
                    {generating ? 'Generating...' : 'Generate AI Summary'}
                  </button>
                )}
              </div>
              {report.ai_summary ? (
                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="text-indigo-600" size={20} />
                    <span className="font-semibold text-gray-800">AI Analysis</span>
                  </div>
                  <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{report.ai_summary}</p>
                </div>
              ) : (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
                  <p className="text-gray-500 mb-3">No AI summary generated for this month yet</p>
                  <button
                    onClick={generateAIReport}
                    disabled={generating}
                    className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all disabled:opacity-50"
                  >
                    {generating ? 'Generating...' : 'Generate AI Summary'}
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

