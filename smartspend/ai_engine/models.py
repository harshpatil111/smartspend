from django.db import models

from django.db import models
from django.conf import settings

User = settings.AUTH_USER_MODEL


class AIInsight(models.Model):
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="ai_insights"
    )
    total_expense = models.DecimalField(max_digits=10, decimal_places=2)
    top_category = models.CharField(max_length=100)
    ai_response = models.TextField()

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"AI Insight for {self.user} on {self.created_at.date()}"

class MonthlyAIReport(models.Model):
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="monthly_ai_reports"
    )

    month = models.PositiveSmallIntegerField()
    year = models.PositiveSmallIntegerField()

    total_expense = models.DecimalField(max_digits=10, decimal_places=2)
    top_category = models.CharField(max_length=100)
    ai_summary = models.TextField()

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("user", "month", "year")

    def __str__(self):
        return f"{self.user} - {self.month}/{self.year}"
