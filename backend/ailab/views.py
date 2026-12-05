from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from .serializers import GenerateAdSerializer


@api_view(['POST'])
@permission_classes([AllowAny])
def generate(request):
    serializer = GenerateAdSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    business = serializer.validated_data['business'].strip().rstrip('.')
    channel = serializer.validated_data['channel']
    clean = business or 'your business'
    business_tag = ''.join(part.title() for part in clean.split())[:22]
    copy = {
        'meta': {
            'headline': f'Stop scrolling: {clean} built for real results.',
            'caption': f'A sharper offer, a clearer story and creative built to stop the scroll. That is what {clean} deserves this season.',
            'cta': 'Book your spot',
            'channel_tag': '#MetaAds',
        },
        'google': {
            'headline': f'{clean} — Book Today & Experience the Difference',
            'caption': f'Looking for {clean}? Find the right fit, get the details you need and take your next step today.',
            'cta': 'Get Instant Quote',
            'channel_tag': '#GoogleSearch',
        },
        'reel': {
            'headline': f'3 reasons why {clean} is trending this week.',
            'caption': f'Here is what makes {clean} worth a closer look. Watch, save this for later and share it with someone who would love it.',
            'cta': 'Watch the reel',
            'channel_tag': '#InstagramReels',
        },
    }[channel]
    return Response({
        'headline': copy['headline'],
        'caption': copy['caption'],
        'hashtags': ['#AdgineAcademy', copy['channel_tag'], f'#{business_tag or "Growth"}'],
        'cta': copy['cta'],
        'demo': True,
    })
