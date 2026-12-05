import pytest
from rest_framework.test import APIClient


@pytest.mark.django_db
def test_generate_returns_template_ad_copy():
    response = APIClient().post('/api/ailab/generate/', {'business': 'ceramic mugs'}, format='json')
    assert response.status_code == 200
    assert 'ceramic mugs' in response.data['headline']
    assert response.data['demo'] is True
    assert response.data['cta']


@pytest.mark.django_db
def test_generate_requires_business():
    response = APIClient().post('/api/ailab/generate/', {'business': ' '}, format='json')
    assert response.status_code == 400
