import pytest
from django.urls import reverse
from .models import Module, Topic


@pytest.mark.django_db
def test_module_slug_and_topic_order():
    module = Module.objects.create(order=1, title='A Test Module')
    Topic.objects.create(module=module, text='second', order=2)
    Topic.objects.create(module=module, text='first', order=1)
    assert module.slug == 'a-test-module'
    assert list(module.topics.values_list('text', flat=True)) == ['first', 'second']


@pytest.mark.django_db
def test_module_list_and_detail_api():
    module = Module.objects.create(order=1, title='Digital Marketing')
    Topic.objects.create(module=module, text='Campaign planning', order=1)
    client = __import__('rest_framework.test', fromlist=['APIClient']).APIClient()
    list_response = client.get('/api/modules/')
    detail_response = client.get(f'/api/modules/{module.slug}/')
    assert list_response.status_code == 200
    assert list_response.data[0]['topics'] == ['Campaign planning']
    assert detail_response.status_code == 200
    assert detail_response.data['slug'] == module.slug
