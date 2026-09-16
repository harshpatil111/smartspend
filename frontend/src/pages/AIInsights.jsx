import { useState, useEffect } from 'react'
import api from '../services/api'
import { Brain, Send, Sparkles, MessageSquare, Loader2 } from 'lucide-react'

export default function AIInsights() {
  const [insights, setInsights] = useState([])
  const [chatMessages, setChatMessages] = useState([])
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [generatingInsight, setGeneratingInsight] = useState(false)

  useEffect(() => {
    // In a real app, you'd fetch historical insights from an endpoint
    // For now, we'll use local state
  }, [])

  const generateInsight = async () => {
    setGeneratingInsight(true)
    try {
      // Get current month's summary
      const currentDate = new Date()
      const month = currentDate.getMonth() + 1
      const year = currentDate.getFullYear()
      
      const summaryRes = await api.get(`/api/analytics/monthly-summary/?month=${month}&year=${year}`)
      const summary = summaryRes.data

      const topCategory = summary.category_breakdown?.[0] || { category__name: 'N/A', total: 0 }

      const response = await api.post('/api/ai/insights/', {
        total_expense: summary.total_spent || 0,
        top_category: topCategory.category__name || 'N/A'
      })

      const newInsight = {
        id: response.data.insight_id,
        total_expense: summary.total_spent || 0,
        top_category: topCategory.category__name || 'N/A',
        ai_response: response.data.ai_insights,
        created_at: new Date().toISOString()
      }

      setInsights([newInsight, ...insights])
    } catch (error) {
      console.error('Error generating insight:', error)
      const errorMsg = error.response?.data?.detail || error.response?.data?.message || 'Failed to generate insight. Please make sure you have expenses and the backend is running.'
      alert(errorMsg)
    } finally {
      setGeneratingInsight(false)
    }
  }

  const sendChatMessage = async () => {
    if (!message.trim() || loading) return

    const userMessage = { role: 'user', content: message }
    setChatMessages([...chatMessages, userMessage])
    setMessage('')
    setLoading(true)

    try {
      const response = await api.post('/api/ai/chat/', {
        message: userMessage.content
      })

      const aiMessage = { role: 'assistant', content: response.data.response }
      setChatMessages([...chatMessages, userMessage, aiMessage])
    } catch (error) {
      console.error('Error sending message:', error)
      const errorMsg = error.response?.data?.detail || error.response?.data?.message || 'Sorry, I encountered an error. Please make sure the backend is running and Groq API key is configured.'
      const errorMessage = { role: 'assistant', content: errorMsg }
      setChatMessages([...chatMessages, userMessage, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
            <Brain className="text-indigo-600" size={32} />
            AI Insights Dashboard
          </h1>
          <p className="text-gray-600 mt-1">Get intelligent financial advice powered by AI</p>
        </div>
        <button
          onClick={generateInsight}
          disabled={generatingInsight}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg disabled:opacity-50"
        >
          {generatingInsight ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <Sparkles size={20} />
              <span>Generate Insight</span>
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AI Chat */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare className="text-purple-600" size={24} />
            <h2 className="text-xl font-bold text-gray-800">AI Financial Advisor</h2>
          </div>
          <div className="h-96 overflow-y-auto mb-4 space-y-4 border rounded-lg p-4 bg-gray-50">
            {chatMessages.length === 0 ? (
              <div className="flex items-center justify-center h-full text-gray-500">
                <div className="text-center">
                  <Brain className="mx-auto mb-2 text-gray-400" size={48} />
                  <p>Start a conversation with your AI financial advisor</p>
                </div>
              </div>
            ) : (
              chatMessages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                        : 'bg-white border border-gray-200 text-gray-800'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              ))
            )}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 rounded-lg p-3">
                  <Loader2 className="animate-spin text-indigo-600" size={20} />
                </div>
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
              placeholder="Ask about your finances..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            />
            <button
              onClick={sendChatMessage}
              disabled={loading || !message.trim()}
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={20} />
            </button>
          </div>
        </div>

        {/* Generated Insights */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="text-indigo-600" size={24} />
            <h2 className="text-xl font-bold text-gray-800">Generated Insights</h2>
          </div>
          <div className="h-96 overflow-y-auto space-y-4">
            {insights.length === 0 ? (
              <div className="flex items-center justify-center h-full text-gray-500">
                <div className="text-center">
                  <Brain className="mx-auto mb-2 text-gray-400" size={48} />
                  <p>No insights generated yet</p>
                  <p className="text-sm mt-1">Click "Generate Insight" to get started</p>
                </div>
              </div>
            ) : (
              insights.map((insight) => (
                <div
                  key={insight.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
                        <Brain className="text-white" size={16} />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">
                          ₹{insight.total_expense.toLocaleString('en-IN')} • {insight.top_category}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(insight.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-700 whitespace-pre-wrap">{insight.ai_response}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

