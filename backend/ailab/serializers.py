from rest_framework import serializers


class GenerateAdSerializer(serializers.Serializer):
    business = serializers.CharField(max_length=120, trim_whitespace=True)
    channel = serializers.ChoiceField(choices=('meta', 'google', 'reel'), default='meta')

    def validate_business(self, value):
        if len(value) < 2:
            raise serializers.ValidationError('Tell us what your business sells.')
        return value
