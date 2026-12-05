from django.contrib import admin
from .models import Module, Topic


class TopicInline(admin.TabularInline):
    model = Topic
    extra = 1


@admin.register(Module)
class ModuleAdmin(admin.ModelAdmin):
    list_display = ('order', 'title', 'slug')
    list_display_links = ('title',)
    ordering = ('order',)
    prepopulated_fields = {'slug': ('title',)}
    inlines = [TopicInline]


@admin.register(Topic)
class TopicAdmin(admin.ModelAdmin):
    list_display = ('text', 'module', 'order')
    list_filter = ('module',)
    search_fields = ('text', 'module__title')
