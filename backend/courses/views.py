from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from .models import Module


def serialize_module(module):
    return {
        'order': module.order,
        'title': module.title,
        'slug': module.slug,
        'summary': module.summary,
        'topics': [topic.text for topic in module.topics.all()],
        'client_confirmation': module.order == 11,
    }


@api_view(['GET'])
@permission_classes([AllowAny])
def modules(request):
    queryset = Module.objects.prefetch_related('topics').all()
    return Response([serialize_module(module) for module in queryset])


@api_view(['GET'])
@permission_classes([AllowAny])
def module_detail(request, slug):
    module = get_object_or_404(Module.objects.prefetch_related('topics'), slug=slug)
    return Response(serialize_module(module))
