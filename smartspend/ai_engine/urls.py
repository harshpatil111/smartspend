from django.urls import path
from .views import SpendingInsightView, FinanceChatView, MonthlyAIReportView

urlpatterns = [
    path('insights/', SpendingInsightView.as_view()),
    path('chat/', FinanceChatView.as_view()),
    path("monthly-report/", MonthlyAIReportView.as_view()),

]
