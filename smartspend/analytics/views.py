from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.db.models import Sum
from expenses.models import Expense
from budgets.models import Budget

class MonthlySummaryView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        month = int(request.query_params.get('month'))
        year = int(request.query_params.get('year'))

        expenses = Expense.objects.filter(
            user=request.user,
            expense_date__month=month,
            expense_date__year=year
        )

        total_spent = expenses.aggregate(total=Sum('amount'))['total'] or 0

        category_breakdown = expenses.values(
            'category__name'
        ).annotate(
            total=Sum('amount')
        )

        budgets = Budget.objects.filter(
            user=request.user,
            month=month,
            year=year
        )

        budget_data = []
        for b in budgets:
            spent = expenses.filter(category=b.category).aggregate(
                total=Sum('amount')
            )['total'] or 0

            budget_data.append({
                'category': b.category.name,
                'limit': b.monthly_limit,
                'spent': spent,
                'remaining': b.monthly_limit - spent
            })

        return Response({
            'total_spent': total_spent,
            'category_breakdown': category_breakdown,
            'budget_status': budget_data
        })

