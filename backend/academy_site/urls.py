from django.urls import path
from . import views

urlpatterns = [
    path('faqs/', views.faqs, name='faqs'),
    path('careers/', views.careers, name='careers'),
    path('tools/', views.tools, name='tools'),
    path('stats/', views.stats, name='stats'),
]
