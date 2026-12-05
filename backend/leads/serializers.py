import re
from rest_framework import serializers
from .models import Enquiry


class EnquirySerializer(serializers.ModelSerializer):
    website = serializers.CharField(write_only=True, required=False, allow_blank=True, default='')

    class Meta:
        model = Enquiry
        fields = ('id', 'name', 'phone', 'email', 'course_interest', 'preferred_time', 'source', 'website')
        read_only_fields = ('id',)
        extra_kwargs = {'email': {'required': False, 'allow_blank': True}}

    def validate_website(self, value):
        if value:
            raise serializers.ValidationError('Invalid submission.')
        return value

    def validate_phone(self, value):
        normalized = re.sub(r'[\s()-]', '', value)
        if not re.fullmatch(r'(?:\+?91)?[6-9]\d{9}', normalized):
            raise serializers.ValidationError('Enter a valid Indian mobile number.')
        return normalized if normalized.startswith('+') else f'+91{normalized[-10:]}'

    def validate_name(self, value):
        value = value.strip()
        if len(value) < 2:
            raise serializers.ValidationError('Enter your name.')
        return value

    def create(self, validated_data):
        validated_data.pop('website', None)
        return super().create(validated_data)
