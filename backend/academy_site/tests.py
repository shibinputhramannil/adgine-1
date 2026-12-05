import pytest
from rest_framework.test import APIClient
from .models import Career, FAQ, Stat, Tool


@pytest.mark.django_db
def test_public_site_content_endpoints():
    FAQ.objects.create(question='How long is the course?', answer='03 months', order=1)
    Career.objects.create(title='PPC Specialist', description='Run paid campaigns.', order=1)
    Tool.objects.create(name='Google Ads', order=1)
    Stat.objects.create(value='03', label='Months', order=1)
    client = APIClient()
    assert client.get('/api/faqs/').data[0]['question'] == 'How long is the course?'
    assert client.get('/api/careers/').data[0]['title'] == 'PPC Specialist'
    assert client.get('/api/tools/').data == ['Google Ads']
    assert client.get('/api/stats/').data[0]['value'] == '03'
