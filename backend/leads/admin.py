import csv
from django.contrib import admin
from django.http import HttpResponse
from .models import Enquiry


@admin.action(description='Export selected enquiries to CSV')
def export_enquiries_csv(modeladmin, request, queryset):
    response = HttpResponse(content_type='text/csv')
    response['Content-Disposition'] = 'attachment; filename="enquiries.csv"'
    writer = csv.writer(response)
    writer.writerow(['Name', 'Phone', 'Email', 'Course interest', 'Preferred time', 'Source', 'Created at', 'Status'])
    for enquiry in queryset:
        writer.writerow([
            enquiry.name, enquiry.phone, enquiry.email, enquiry.course_interest,
            enquiry.preferred_time, enquiry.source, enquiry.created_at.isoformat(), enquiry.status,
        ])
    return response


@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):
    list_display = ('name', 'phone', 'email', 'course_interest', 'created_at', 'status')
    list_filter = ('status', 'created_at', 'course_interest')
    search_fields = ('name', 'phone', 'email')
    readonly_fields = ('created_at',)
    actions = [export_enquiries_csv]
