from django.urls import path
from .views import module_detail, modules

urlpatterns = [
    path('modules/', modules, name='modules'),
    path('modules/<slug:slug>/', module_detail, name='module-detail'),
]
