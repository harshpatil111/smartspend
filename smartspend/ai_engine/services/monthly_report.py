from ai_engine.services.groq_client import generate_finance_insight


def generate_monthly_report(user, total_expense, top_category, month, year):
    prompt = f"""
    Generate a monthly financial report for the user.

    Month: {month}/{year}
    Total Expense: {total_expense}
    Top Spending Category: {top_category}

    Include:
    - Spending analysis
    - Problems
    - 3 clear improvement suggestions
    - Savings advice
    """

    return generate_finance_insight(prompt)
