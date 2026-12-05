from django.core.management.base import BaseCommand
from django.apps import apps
from courses.models import Module, Topic

FAQS = [
    ('How long is the course?', 'The programme runs for 03 months and includes 300+ learning hours. Send an enquiry to ask about the next batch schedule.'),
    ('How many modules are included?', 'The curriculum covers strategy, design, search, paid media, analytics, AI and more. Browse the course catalogue for the full module list.'),
    ('What will I actually learn?', 'The curriculum covers digital marketing foundations, audience research, branding and copywriting, graphic design, WordPress and e-commerce, SEO, Google Ads, organic social, Meta Ads, email, analytics and automation, generative AI, and career readiness.'),
    ('Who is the trainer?', 'Jothika VR, Digital Marketing Trainer, leads the programme with industry experience and certifications across leading platforms.'),
    ('Do I get a certificate?', 'Certification pathways include an Adgine Certificate of Completion, a STED Council certificate, and international options such as Google, Meta, HubSpot, Semrush and Digital Unlocked.'),
    ('Is placement support available?', 'Career support includes internship opportunities, placement guidance and portfolio development. Send an enquiry to discuss the support available for your goals.'),
    ('What are the fees, batch timings, mode and eligibility?', 'Send an enquiry and our team will share current fees, batch timings, learning mode and eligibility with you.'),
]

CAREERS = [
    ('PPC Specialist', 'Run high-converting ads on Google, Facebook and more'),
    ('SEO Specialist', 'Rank websites higher on search engines'),
    ('Content Marketer', 'Create engaging blogs, copy and digital content'),
    ('Freelancer', 'Work with clients in India and abroad'),
    ('Social Media Manager', 'Build and manage brand presence on social media'),
    ('Digital Marketing Strategist', 'Plan and execute powerful marketing campaigns'),
    ('Influencer Marketing Manager', 'Collaborate with influencers to boost brand awareness'),
]

TOOLS = [
    'Google Search Console', 'Semrush', 'Google Ads', 'Ubersuggest', 'Ahrefs', 'Photoshop',
    'Google Trends', 'RankMath', 'Canva', 'Illustrator', 'Adobe Express', 'Magnific', 'Grammarly',
    'Jasper', 'Gemini', 'ChatGPT', 'Veo 3', 'LinkedIn', 'Gamma', 'Zapier', 'Meta', 'Buffer',
    'YouTube Studio', 'Mailchimp', 'WooCommerce', 'Shopify',
]

STATS = [
    ('03', 'Months of practical learning'),
    ('300+', 'Learning hours'),
    ('14', 'Curriculum modules'),
]



MODULES = [
    ('Foundations of Digital Marketing & AI', 'Explore the digital marketing landscape, core frameworks, customer journeys and AI foundations.', [
        'Introduction to Digital Marketing – evolution, ecosystem, landscape',
        'Traditional vs Digital Marketing – key differences, industry shift',
        'Marketing Frameworks: AIDA, RACE, 4Ps, POEM – practical application',
        'Inbound vs Outbound Marketing', 'Marketing Funnel & Customer Journey Map',
        'Role of Digital Media in Modern Business', 'Career Paths in Digital Marketing – roles, salaries, scope',
        'Introduction to AI in Marketing – tools overview, prompt engineering basics',
        'Setting up your Digital Marketing Toolkit (accounts, free tools)',
    ]),
    ('Audience Research & Customer Personas', 'Understand audiences, buying behaviour, market research and competitive context.', [
        'Customer Segmentation – demographic, psychographic, behavioural, geographic',
        'Creating B2B & B2C Customer Personas (avatars)', 'Customer Touch Points & Moments of Truth',
        'Competitor Analysis – frameworks & tools (SpyFu, Semrush)',
        'Market Research methods – surveys, interviews, web analytics',
        'Consumer Psychology & Buying Behaviour', 'Google Trends for audience insight',
        'Marketing Psychology – using psychology in copy & campaigns',
    ]),
    ('Branding, Content Strategy & Copywriting', 'Shape brand identity, plan useful content and write platform-aware copy.', [
        'What is Branding?', 'Branding vs Marketing vs Advertising', 'Personal Branding (LinkedIn)',
        'Brand Positioning, Value & Online Reputation Management (ORM)',
        'Content Marketing as the Backbone of Digital Marketing',
        'Content Writing vs Copywriting – differences & use cases',
        'Writing Catchy Headlines, Taglines & CTAs', 'Copywriting for different platforms (ads, emails, landing pages)',
        'Content Calendar Planning & Content Strategy', 'Blog Writing Process & SEO-optimised content',
        'Brand Audit & SPEC AD creation',
    ]),
    ('Graphic Design & Visual Content Creation', 'Create campaign-ready visual content using design tools and principles.', [
        'Design Principles: hierarchy, contrast, whitespace, alignment',
        'Canva – posts, carousels, thumbnails, presentations, reels covers',
        'Brand Kits – colors, fonts, logos in Canva', 'Color Psychology & Typography in Content',
        'Photoshop Basics – photo editing & compositing', 'Adobe Illustrator Basics – vector graphics',
        'Figma & UI/UX Design introduction',
        'Generating & sourcing stock images & videos (Freepik, Pexels, Adobe Stock)',
        'Creating Animations & GIFs (Canva Animate, Lottie)',
        'AI Image Generation (Canva AI, Adobe Firefly, Freepik AI)',
    ]),
    ('Website Development & WordPress', 'Plan and build responsive websites, landing pages and introductory e-commerce experiences.', [
        'Website Planning – wireframing, sitemap, purpose', 'Domain, Hosting – what they are, how to purchase & install',
        'WordPress Installation (cPanel) & Dashboard walkthrough',
        'Themes (Divi, Themify, Elementor) – installation & customisation',
        'Plugins – essential plugins for SEO, security, performance', 'Wireframe using Visily',
        'Creating: Home, About, Services, Contact, Portfolio pages',
        'Landing Pages – anatomy, hero sections, social proof, CTA',
        'Introduction to WooCommerce (e-commerce on WordPress)',
        'Introduction to Shopify – setup, themes, product listing', 'Website Security & Ongoing Maintenance',
        'Mobile Responsiveness & Page Speed Optimisation',
    ]),
    ('Search Engine Optimisation (SEO) – Complete', 'Cover technical, on-page, off-page and local search optimisation.', [
        'How Search Engines Work – crawling, indexing, ranking algorithms', 'Types of SEO: White Hat, Black Hat, Grey Hat',
        'Keyword Research – tools (Ahrefs, Semrush, Ubersuggest, Google KP), intent, clustering',
        'On-Page SEO: meta titles, descriptions, H-tags, image alt text, URL structure',
        'Content Optimisation with RankMath / Yoast SEO',
        'E-E-A-T Framework (Experience, Expertise, Authoritativeness, Trustworthiness)',
        'Off-Page SEO – link building, social bookmarking, directory submission, press release',
        'Technical SEO – XML/HTML sitemap, schema markup, canonical tags, 404, redirects, robots.txt',
        'Mobile Friendliness, Page Speed Insights, Core Web Vitals',
        'Local SEO – Google Business Profile setup, NAP consistency, reviews, Bing Places',
        'SEO Audit methodology & SEO Roadmap', 'Blogging Platforms – WordPress Blog, Blogger, Tumblr',
    ]),
    ('Google Ads & Search Engine Marketing (SEM)', 'Set up, measure and optimise Google Ads campaigns across formats.', [
        'SEM vs SEO – how they complement each other', 'Google Ads Account Setup, Dashboard & Campaign Structure',
        'Keyword Match Types, Negative Keywords & Search Term Reports', 'Writing High-Converting Ad Copy',
        'Ad Extensions & Ad Rank / Quality Score',
        'Campaign Types: Search, Display, Video, Shopping, Performance Max, Demand Gen',
        'Bidding Strategies & Budget Management', 'Conversion Tracking setup',
        'Google Tag Manager (GTM) – setup & configuration', 'Campaign Forecasting, Optimisation & Scaling',
    ]),
    ('Social Media Marketing (Organic) – All Platforms', 'Plan platform-specific organic content, communities and influencer collaborations.', [
        'Social Media Landscape – algorithms, reach, types of social networks',
        'Developing Audience Personas for Social Media', 'Content Buckets / Content Pillars strategy',
        'Instagram Marketing – profile optimisation, reels, stories, AIDA rule, R-A-C-E-UP formula',
        'Facebook Marketing – page setup, organic growth, engagement content',
        'LinkedIn Marketing – personal page, company page, 500 connections, B2B strategy',
        'YouTube Marketing & YouTube SEO – channel optimisation, thumbnails, VidIQ, cards',
        'Social Media Calendar planning & scheduling (Buffer, Hootsuite)',
        'Key Metrics for Social Media Performance', 'Social Media Audit methodology',
        'Influencer Marketing – types, finding influencers, outreach, collaboration models, UGC',
        'Short-Form Video Production – mobile videography basics, CapCut/Premiere Rush editing',
    ]),
    ('Meta Ads (Facebook & Instagram Advertising)', 'Build and optimise paid campaigns across Meta placements.', [
        'Meta Business Portfolio & Ads Manager Setup',
        'Campaign Objectives: Reach, Traffic, Engagement, Leads, Sales, App Installs',
        'Structure of Meta Ads – Campaign → Ad Set → Ad', 'Audience Types – Custom, Lookalike, Saved Audiences',
        'Facebook Pixel setup & Event Tracking', 'Ad Formats: Image, Video, Carousel, Collection, Stories',
        'Writing Copy for Meta Ads', 'Lead Generation Campaigns & Lead Forms',
        'Retargeting & Remarketing Strategies', 'A/B Testing Ads',
        'Competitor Analysis within Meta Ads', 'Meta Analytics & Campaign Optimisation',
        'Connecting Instagram, Facebook & WhatsApp Business',
        'Tips for successful performance marketing campaigns',
    ]),
    ('Email Marketing', 'Create email campaigns and understand deliverability and performance.', [
        'Email Marketing Fundamentals – why email still works',
        'Types of Emails – newsletters, promotional, transactional, drip',
        'Mailchimp & Benchmark – setup, campaign creation, templates',
        'Measuring success – Open Rate, CTR, Unsubscribes, ROI',
        'Deliverability best practices & GDPR compliance',
    ]),
    ('E-Commerce, Affiliate & Performance Marketing', 'Explore commerce campaign setup, affiliate programmes and performance measurement.', [
        'E-commerce store setup & sales funnels (Shopify / WooCommerce)',
        'Product feeds & Shopping / catalogue ads',
        'Affiliate marketing programs – how they work, platforms, commissions',
        'Performance marketing metrics – ROAS, CAC, LTV, conversion rate',
        'Conversion rate optimisation for product pages',
    ]),
    ('Analytics, Reporting & Marketing Automation', 'Connect analytics tools, measure campaign results and prepare client-ready reporting.', [
        'Google Analytics 4 – setup, reports, audience overview, acquisition, behaviour',
        'Google Search Console – setup, indexing, performance, manual actions',
        'Google Tag Manager – setup, triggers, variables', 'GA + GSC + GTM Integration',
        'Key Metrics – CTR, CPC, CPM, ROAS, ROI, Conversion Rate, CAC, LTV',
        'UTM Parameters & Campaign Tracking', 'Social Media Analytics (Meta Insights, LinkedIn, YouTube)',
        'A/B Testing & Attribution Models', 'Marketing Automation – Zapier, Pabbly',
        'Campaign Performance Reporting (client-ready)',
    ]),
    ('Generative AI & Future of Digital Marketing', 'Apply generative AI across marketing workflows with practical prompting.', [
        'What is Generative AI? Use cases in every DM channel',
        'Prompt Engineering – frameworks, effective prompting techniques',
        'ChatGPT / Gemini – content, ad copy, email drafts, strategy, research',
        'AI Tools for Content Writing (Jasper, Copy.ai, Grammarly)',
        'AI Tools for Design & Image Generation (Canva AI, Firefly, Freepik AI)',
        'AI Tools for Video Creation (Veo 3, Runway, Veed.io) & Presentations (Gamma)',
        'AI in SEO – keyword research, content brief, SEO audits', 'AI in SEM – automated bidding, ad copy generation',
        'AI in Social Media Marketing – caption writing, scheduling', 'AI-Assisted Campaign Analytics & Reporting',
    ]),
    ('Career Readiness', 'Prepare a portfolio, present campaign work and explore freelance and agency operations.', [
        'Portfolio Building – what to include, personal portfolio website',
        'Resume / CV Creation for Digital Marketing Roles', 'Mock Campaign Presentation (capstone project)',
        'Freelance & Agency Operations – proposals, quoting, client onboarding, negotiation',
    ]),
]


class Command(BaseCommand):
    help = 'Seed course modules and site content from the brochure. Module 11 topics are suggestions requiring client confirmation.'

    def add_arguments(self, parser):
        parser.add_argument('--force', action='store_true', help='Re-seed even if content exists.')

    def handle(self, *args, **options):
        if Module.objects.exists() and not options.get('force'):
            self.stdout.write('Content already seeded, skipping (use --force to re-seed).')
            return
        for order, (title, summary, topics) in enumerate(MODULES, start=1):
            module, _ = Module.objects.update_or_create(
                order=order,
                defaults={'title': title, 'summary': summary},
            )
            module.topics.all().delete()
            Topic.objects.bulk_create([
                Topic(module=module, order=topic_order, text=text)
                for topic_order, text in enumerate(topics, start=1)
            ])

        FAQ = apps.get_model('academy_site', 'FAQ')
        Career = apps.get_model('academy_site', 'Career')
        Tool = apps.get_model('academy_site', 'Tool')
        Stat = apps.get_model('academy_site', 'Stat')

        FAQ.objects.all().delete()
        FAQ.objects.bulk_create([
            FAQ(question=question, answer=answer, order=order, is_published=True)
            for order, (question, answer) in enumerate(FAQS, start=1)
        ])

        Career.objects.all().delete()
        Career.objects.bulk_create([
            Career(title=title, description=description, order=order)
            for order, (title, description) in enumerate(CAREERS, start=1)
        ])

        Tool.objects.all().delete()
        Tool.objects.bulk_create([
            Tool(name=name, order=order)
            for order, name in enumerate(TOOLS, start=1)
        ])

        Stat.objects.all().delete()
        Stat.objects.bulk_create([
            Stat(value=value, label=label, order=order)
            for order, (value, label) in enumerate(STATS, start=1)
        ])

        self.stdout.write(self.style.SUCCESS(
            'Seeded 14 brochure module groups, FAQs, careers, tools and stats. '
            'Module 11 topics are suggested and require client confirmation.'
        ))
