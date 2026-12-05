from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from .models import Career, FAQ, Stat, Tool


@api_view(['GET'])
@permission_classes([AllowAny])
def faqs(request):
    items = FAQ.objects.filter(is_published=True)
    return Response([{'question': item.question, 'answer': item.answer} for item in items])


@api_view(['GET'])
@permission_classes([AllowAny])
def careers(request):
    return Response([{'title': item.title, 'description': item.description} for item in Career.objects.all()])


@api_view(['GET'])
@permission_classes([AllowAny])
def tools(request):
    return Response([item.name for item in Tool.objects.all()])


@api_view(['GET'])
@permission_classes([AllowAny])
def stats(request):
    return Response([{'value': item.value, 'label': item.label} for item in Stat.objects.all()])
