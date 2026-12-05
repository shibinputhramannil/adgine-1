from django.contrib import admin
from .models import Career, FAQ, Stat, Tool


@admin.register(FAQ)
class FAQAdmin(admin.ModelAdmin):
    list_display = ('order', 'question', 'is_published')
    list_filter = ('is_published',)
    search_fields = ('question', 'answer')
    ordering = ('order',)


@admin.register(Career)
class CareerAdmin(admin.ModelAdmin):
    list_display = ('order', 'title', 'description')
    search_fields = ('title', 'description')
    ordering = ('order',)


@admin.register(Tool)
class ToolAdmin(admin.ModelAdmin):
    list_display = ('order', 'name')
    search_fields = ('name',)
    ordering = ('order',)


@admin.register(Stat)
class StatAdmin(admin.ModelAdmin):
    list_display = ('order', 'value', 'label')
    ordering = ('order',)
