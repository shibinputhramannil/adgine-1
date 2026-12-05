from django.db import migrations


FAQ_COPY = {
    'How long is the course?': (
        'The brochure lists 03 months of practical learning and 300+ learning hours. '
        'Contact the academy to confirm the current batch schedule.',
        'The programme runs for 03 months and includes 300+ learning hours. '
        'Send an enquiry to ask about the next batch schedule.',
    ),
    'How many modules are included?': (
        'The brochure lists 14 module groups in detail while marketing "20+ advanced modules" elsewhere. '
        'The site presents the 14 listed groups and flags the difference until the academy confirms the final count.',
        'The curriculum covers strategy, design, search, paid media, analytics, AI and more. '
        'Browse the course catalogue for the full module list.',
    ),
    'What will I actually learn?': (
        'The listed curriculum covers digital marketing foundations, audience research, branding and copywriting, '
        'graphic design, WordPress and e-commerce, SEO, Google Ads, organic social, Meta Ads, email, analytics '
        'and automation, generative AI, and career readiness.',
        'The curriculum covers digital marketing foundations, audience research, branding and copywriting, '
        'graphic design, WordPress and e-commerce, SEO, Google Ads, organic social, Meta Ads, email, analytics '
        'and automation, generative AI, and career readiness.',
    ),
    'Who is the trainer?': (
        'Jothika VR, Digital Marketing Trainer, leads the programme. The brochure lists Google, HubSpot, Semrush '
        'and Meta Blueprint certifications and 3+ years of industry experience.',
        'Jothika VR, Digital Marketing Trainer, leads the programme with industry experience and certifications '
        'across leading platforms.',
    ),
    'Do I get a certificate?': (
        'The brochure lists an Adgine Certificate of Completion, a STED Council certificate, and international '
        'certifications such as Google, Meta, HubSpot, Semrush and Digital Unlocked.',
        'Certification pathways include an Adgine Certificate of Completion, a STED Council certificate, and '
        'international options such as Google, Meta, HubSpot, Semrush and Digital Unlocked.',
    ),
    'Is placement support available?': (
        'The brochure mentions internship opportunities, placement and career support. Specific placement records '
        'are not published in the brochure, so ask the academy for current details.',
        'Career support includes internship opportunities, placement guidance and portfolio development. '
        'Send an enquiry to discuss the support available for your goals.',
    ),
    'What are the fees, batch timings, mode and eligibility?': (
        'These details are not published in the brochure. Send an enquiry and the academy will share current fees, '
        'batch timings, learning mode and eligibility directly.',
        'Send an enquiry and our team will share current fees, batch timings, learning mode and eligibility with you.',
    ),
}


def update_public_copy(apps, schema_editor):
    FAQ = apps.get_model('academy_site', 'FAQ')
    for question, (old_answer, new_answer) in FAQ_COPY.items():
        FAQ.objects.filter(question=question, answer=old_answer).update(answer=new_answer)

    Stat = apps.get_model('academy_site', 'Stat')
    Stat.objects.filter(value='14', label='Module groups listed in brochure').update(
        label='Curriculum modules'
    )

    Module = apps.get_model('courses', 'Module')
    Module.objects.filter(
        title='E-Commerce, Affiliate & Performance Marketing',
        summary='Suggested correction because brochure repeats email topics; client confirmation required.',
    ).update(summary='Explore commerce campaign setup, affiliate programmes and performance measurement.')


class Migration(migrations.Migration):
    dependencies = [
        ('academy_site', '0001_initial'),
        ('courses', '0001_initial'),
    ]

    operations = [migrations.RunPython(update_public_copy, migrations.RunPython.noop)]
