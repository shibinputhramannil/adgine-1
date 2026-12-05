from django.db import models


class Enquiry(models.Model):
    class Status(models.TextChoices):
        NEW = 'new', 'New'
        CONTACTED = 'contacted', 'Contacted'
        ENROLLED = 'enrolled', 'Enrolled'

    name = models.CharField(max_length=120)
    phone = models.CharField(max_length=16)
    email = models.EmailField(blank=True)
    course_interest = models.CharField(max_length=180)
    preferred_time = models.CharField(max_length=80)
    source = models.CharField(max_length=120, blank=True, default='website')
    created_at = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=12, choices=Status.choices, default=Status.NEW)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name} · {self.phone}'
