from rest_framework import generics
from rest_framework.permissions import AllowAny
from rest_framework.throttling import AnonRateThrottle
from .serializers import EnquirySerializer


class EnquiryRateThrottle(AnonRateThrottle):
    scope = 'enquiries'


class EnquiryCreateView(generics.CreateAPIView):
    serializer_class = EnquirySerializer
    permission_classes = [AllowAny]
    throttle_classes = [EnquiryRateThrottle]
