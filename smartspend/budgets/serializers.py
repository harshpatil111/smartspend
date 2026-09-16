from rest_framework import serializers
from .models import Budget, Category


class BudgetSerializer(serializers.ModelSerializer):
    # user sends category name as plain text
    category = serializers.CharField(write_only=True)

    class Meta:
        model = Budget
        fields = '__all__'
        read_only_fields = ['user']

    def create(self, validated_data):
        category_name = validated_data.pop('category')

        # find or create category for this user
        category, _ = Category.objects.get_or_create(name=category_name)

        budget = Budget.objects.create(
            user=self.context['request'].user,
            category=category,
            **validated_data
        )
        return budget

    def update(self, instance, validated_data):
        # if category is provided while updating
        if 'category' in validated_data:
            category_name = validated_data.pop('category')

            category, _ = Category.objects.get_or_create(name=category_name)
            instance.category = category

        # update remaining normal fields
        for attr, value in validated_data.items():
            setattr(instance, attr, value)

        instance.save()
        return instance

    def to_representation(self, instance):
        representation = super().to_representation(instance)

        # return category as object in response
        if instance.category:
            representation['category'] = {
                'id': instance.category.id,
                'name': instance.category.name
            }
        else:
            representation['category'] = None

        return representation
