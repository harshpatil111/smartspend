from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from ai_engine.services.groq_client import AIServiceError, generate_finance_insight
from ai_engine.models import AIInsight


class SpendingInsightView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        user = request.user

        total_expense = request.data.get("total_expense")
        top_category = request.data.get("top_category")

        prompt = (
            f"My total monthly expense is {total_expense}. "
            f"My highest spending category is {top_category}. "
            "Give me financial improvement suggestions."
        )

        try:
            ai_response = generate_finance_insight(prompt)
        except AIServiceError as error:
            return Response({"detail": str(error)}, status=503)

        insight = AIInsight.objects.create(
            user=user,
            total_expense=total_expense,
            top_category=top_category,
            ai_response=ai_response
        )

        return Response({
            "status": "success",
            "insight_id": insight.id,
            "ai_insights": ai_response
        })


class FinanceChatView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        user = request.user
        message = request.data.get("message")

        if not message:
            return Response({"error": "Message is required"}, status=400)

        try:
            ai_response = generate_finance_insight(message)
        except AIServiceError as error:
            return Response({"detail": str(error)}, status=503)

        return Response({
            "status": "success",
            "response": ai_response
        })

from ai_engine.models import MonthlyAIReport
from ai_engine.services.monthly_report import generate_monthly_report
from datetime import datetime


class MonthlyAIReportView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        user = request.user

        month = request.data.get("month")
        year = request.data.get("year")
        total_expense = request.data.get("total_expense")
        top_category = request.data.get("top_category")

        try:
            ai_summary = generate_monthly_report(
                user=user,
                total_expense=total_expense,
                top_category=top_category,
                month=month,
                year=year
            )
        except AIServiceError as error:
            return Response({"detail": str(error)}, status=503)

        report, created = MonthlyAIReport.objects.update_or_create(
            user=user,
            month=month,
            year=year,
            defaults={
                "total_expense": total_expense,
                "top_category": top_category,
                "ai_summary": ai_summary
            }
        )

        return Response({
            "status": "success",
            "created": created,
            "report_id": report.id,
            "ai_summary": ai_summary
        })
