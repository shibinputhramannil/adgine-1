import pytest
from rest_framework.test import APIClient
from .models import Enquiry


@pytest.mark.django_db
def test_enquiry_accepts_valid_indian_phone_and_normalizes_it():
    response = APIClient().post('/api/enquiries/', {
        'name': '  Asha Nair ',
        'phone': '98765 43210',
        'email': 'asha@example.com',
        'course_interest': 'AI Integrated Digital Marketing And Graphic Design',
        'preferred_time': 'Evening',
        'website': '',
    }, format='json')
    assert response.status_code == 201
    enquiry = Enquiry.objects.get()
    assert enquiry.name == 'Asha Nair'
    assert enquiry.phone == '+919876543210'


@pytest.mark.django_db
def test_enquiry_rejects_invalid_phone_and_honeypot():
    client = APIClient()
    payload = {
        'name': 'Asha', 'phone': '12345', 'course_interest': 'Digital Marketing',
        'preferred_time': 'Evening', 'website': '',
    }
    assert client.post('/api/enquiries/', payload, format='json').status_code == 400
    payload['phone'] = '9876543210'
    payload['website'] = 'bot filled this'
    assert client.post('/api/enquiries/', payload, format='json').status_code == 400
    assert Enquiry.objects.count() == 0
