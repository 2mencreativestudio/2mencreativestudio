const { sequelize } = require('./src/config/database');
const models = require('./src/models');

const seedData = async () => {
  try {
    console.log('Starting 2Men Creative Studio database seed...');
    await sequelize.sync({ force: true });

    await models.SiteSetting.bulkCreate([
      { key: 'site_name', value: '2Men Creative Studio', category: 'general' },
      { key: 'site_tagline', value: 'Digital Creativity. Strategic Growth. Lasting Influence.', category: 'general' },
      { key: 'hero_headline', value: 'Creating Viral Content, Building Powerful Brands, and Transforming Digital Presence', category: 'hero' },
      { key: 'contact_email', value: 'pending@2mencreativestudio.example', category: 'contact' },
      { key: 'contact_phone', value: 'WhatsApp pending', category: 'contact' }
    ]);

    await models.PortfolioProject.bulkCreate([
      {
            "title": "Faith-Based Viral Stories",
            "slug": "faith-based-viral-stories",
            "category": "faith-media",
            "tags": [
                  "Christian Content",
                  "Viral Stories",
                  "Youth Lessons"
            ],
            "short_description": "2Men Creative Studio develops warning stories, redemption arcs, spiritual warfare lessons, and youth moral narratives with strong hooks and clear audience takeaways.",
            "featured_image": "assets/portfolio/faith-media-storytelling.jpg",
            "is_published": true,
            "is_featured": true,
            "order_index": 1
      },
      {
            "title": "Educational Promotion Campaigns",
            "slug": "educational-promotions",
            "category": "education",
            "tags": [
                  "School Branding",
                  "Student Motivation",
                  "Education"
            ],
            "short_description": "The studio combines educational communication experience with promotional video, campaign messaging, and social content planning.",
            "featured_image": "assets/portfolio/education-promotion.jpg",
            "is_published": true,
            "is_featured": true,
            "order_index": 2
      },
      {
            "title": "Social Media Growth Systems",
            "slug": "social-media-campaigns",
            "category": "social-media",
            "tags": [
                  "TikTok Growth",
                  "Facebook Marketing",
                  "Audience Growth"
            ],
            "short_description": "2Men Creative Studio creates platform-specific hooks, calendars, audience retention systems, and campaign plans for TikTok, Facebook, Instagram, and YouTube.",
            "featured_image": "assets/portfolio/social-media-growth.jpg",
            "is_published": true,
            "is_featured": true,
            "order_index": 3
      },
      {
            "title": "Digital Product Promotions",
            "slug": "digital-product-promotions",
            "category": "digital-products",
            "tags": [
                  "Course Promotion",
                  "Creator Training",
                  "Launch Content"
            ],
            "short_description": "The studio maps offer positioning, promotional scripts, short videos, and launch content for CapCut courses, creator training, and marketing products.",
            "featured_image": "assets/portfolio/digital-product-promotion.jpg",
            "is_published": true,
            "is_featured": false,
            "order_index": 4
      },
      {
            "title": "CapCut Course Promotion",
            "slug": "capcut-course-promotion",
            "category": "digital-products",
            "tags": [
                  "CapCut",
                  "Video Editing",
                  "Training"
            ],
            "short_description": "2Men Creative Studio packages course promises, lesson highlights, proof points, and short-form ads into a cohesive promotional path.",
            "featured_image": "assets/portfolio/capcut-course-promotion.jpg",
            "is_published": true,
            "is_featured": false,
            "order_index": 5
      },
      {
            "title": "Brand Storytelling System",
            "slug": "brand-storytelling",
            "category": "branding",
            "tags": [
                  "Brand Story",
                  "Positioning",
                  "Digital Presence"
            ],
            "short_description": "The studio clarifies the brand story, audience promise, content pillars, and campaign angles for stronger public positioning.",
            "featured_image": "assets/portfolio/brand-storytelling.jpg",
            "is_published": true,
            "is_featured": false,
            "order_index": 6
      }
]);

    await models.Skill.bulkCreate([
      { category: 'Marketing', skill_name: 'Social Media Marketing', proficiency: 92, order_index: 1 },
      { category: 'Marketing', skill_name: 'Viral Content Strategy', proficiency: 90, order_index: 2 },
      { category: 'Storytelling', skill_name: 'Scriptwriting', proficiency: 90, order_index: 3 },
      { category: 'Video', skill_name: 'Video Editing', proficiency: 88, order_index: 4 },
      { category: 'Education', skill_name: 'Educational Promotion', proficiency: 94, order_index: 5 },
      { category: 'Faith Media', skill_name: 'Christian Media Development', proficiency: 86, order_index: 6 },
      { category: 'Branding', skill_name: 'Brand Positioning', proficiency: 88, order_index: 7 },
      { category: 'Tools', skill_name: 'CapCut', proficiency: 90, order_index: 8 },
      { category: 'Tools', skill_name: 'Canva', proficiency: 86, order_index: 9 },
      { category: 'Tools', skill_name: 'ChatGPT and AI tools', proficiency: 88, order_index: 10 }
    ]);

    await models.ServicePackage.bulkCreate([
      {
            "package_name": "Viral Content Creation",
            "price_text": "Contact for Quote",
            "description": "Short-form storytelling systems for TikTok, reels, YouTube shorts, motivational videos, faith-based stories, school campaigns, and brand narratives.",
            "features": [
                  "TikTok and short-form content strategy",
                  "Motivational storytelling videos",
                  "Faith-based storytelling production",
                  "Educational promotional campaigns",
                  "Brand storytelling and scriptwriting",
                  "High-retention viral hooks"
            ],
            "is_active": true,
            "is_featured": true,
            "order_index": 1
      },
      {
            "package_name": "Social Media Marketing",
            "price_text": "Contact for Quote",
            "description": "Platform-specific growth strategy for TikTok, Facebook, Instagram, and YouTube, with practical campaign planning and audience development.",
            "features": [
                  "TikTok growth strategy",
                  "Facebook marketing campaigns",
                  "Instagram promotion",
                  "YouTube channel branding",
                  "Audience growth strategy",
                  "Content monetization consulting"
            ],
            "is_active": true,
            "is_featured": false,
            "order_index": 2
      },
      {
            "package_name": "Branding & Digital Consulting",
            "price_text": "Contact for Quote",
            "description": "Strategic direction for personal brands, businesses, schools, churches, and digital product creators that need a sharper online presence.",
            "features": [
                  "Personal brand development",
                  "Business digital presence strategy",
                  "Portfolio development coordination",
                  "Social media audits",
                  "Marketing campaign planning",
                  "Course promotion direction"
            ],
            "is_active": true,
            "is_featured": false,
            "order_index": 3
      },
      {
            "package_name": "Video Production & Editing",
            "price_text": "Contact for Quote",
            "description": "Professional video editing and production for ads, church media, school campaigns, short-form reels, and digital product launches.",
            "features": [
                  "CapCut video editing",
                  "AI video development",
                  "Promotional ad videos",
                  "School adverts",
                  "Church media campaigns",
                  "Social media reels and shorts"
            ],
            "is_active": true,
            "is_featured": false,
            "order_index": 4
      },
      {
            "package_name": "Faith-Based Media",
            "price_text": "Contact for Quote",
            "description": "Faith-friendly media strategy for churches, ministries, Christian creators, youth programs, warning stories, redemption arcs, and moral lessons.",
            "features": [
                  "Christian warning stories",
                  "Redemption arc storytelling",
                  "Spiritual warfare content",
                  "Youth moral lessons",
                  "Church video campaigns",
                  "Ministry communication support"
            ],
            "is_active": true,
            "is_featured": false,
            "order_index": 5
      },
      {
            "package_name": "Educational Promotions",
            "price_text": "Contact for Quote",
            "description": "Educational branding and campaign support backed by Ocharive John&apos;s 19+ years in science, technology, and student communication.",
            "features": [
                  "School branding campaigns",
                  "Student motivational seminars",
                  "Educational awareness projects",
                  "Course creation promotion",
                  "Learning product campaigns",
                  "Parent and student communication"
            ],
            "is_active": true,
            "is_featured": false,
            "order_index": 6
      },
      {
            "package_name": "Digital Product Promotion",
            "price_text": "Contact for Quote",
            "description": "Launch and growth support for CapCut courses, creator training, marketing education products, and knowledge-based offers.",
            "features": [
                  "Digital product launch messaging",
                  "CapCut course promotion",
                  "Content creator training funnels",
                  "Offer page content planning",
                  "Social proof positioning",
                  "Educational sales content"
            ],
            "is_active": true,
            "is_featured": false,
            "order_index": 7
      }
]);

    await models.Testimonial.bulkCreate([
      { client_name: 'School Promotion Client', client_role: 'Education Partner', client_company: 'Placeholder Review', testimonial_text: '2Men Creative Studio brings clarity, discipline, and strong storytelling to educational promotion.', rating: 5, is_approved: true, order_index: 1 },
      { client_name: 'Ministry Media Partner', client_role: 'Faith-Based Client', client_company: 'Placeholder Review', testimonial_text: 'Their faith-friendly media approach helps ministry messages feel engaging while preserving purpose and tone.', rating: 5, is_approved: true, order_index: 2 },
      { client_name: 'Business Growth Client', client_role: 'Small Business Owner', client_company: 'Placeholder Review', testimonial_text: 'A strong creative partner for social media visibility, promotional videos, and brand storytelling.', rating: 5, is_approved: true, order_index: 3 }
    ]);

    console.log('2Men Creative Studio database seeding completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedData();
