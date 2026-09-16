from django.contrib import admin
from django.contrib import admin
from .models import AIInsight

@admin.register(AIInsight)
class AIInsightAdmin(admin.ModelAdmin):
    list_display = ("user", "top_category", "created_at")
    list_filter = ("created_at",)
    search_fields = ("user__email", "top_category")

