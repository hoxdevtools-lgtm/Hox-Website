/**
 * Every piece of copy the page renders lives here, so editing the site means
 * editing data rather than JSX. Anything that also appears in the JSON-LD in
 * index.html is marked — keep the two in sync.
 */

export const CONTACT = {
    email: 'info@hoxinfotech.com',
    phone: '+91 9995550353',
    phoneHref: '+919995550353',
    whatsappNumber: '919995550353',
};

export const NAV_LINKS = [
    { id: 'home', label: 'Home' },
    { id: 'courses', label: 'Courses' },
    { id: 'live', label: 'Live Sessions' },
    { id: 'projects', label: 'Projects' },
    { id: 'ai-tutor', label: 'AI Tutor' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'faq', label: 'FAQ' },
];

/** Every section id on the page, in document order — used for scroll-spying. */
export const SECTION_IDS = [
    'home',
    'courses',
    'live',
    'projects',
    'ai-tutor',
    'adodad',
    'services',
    'about',
    'faq',
];

export const HERO = {
    badge: 'Now enrolling · 100% placement assistance',
    title: 'Hox Infotech',
    subtitle: 'Master Tech Skills with Real Projects',
    chips: ['📱 Flutter', '⚛️ MERN Stack', '🐍 Python', '📊 Data Science'],
    stats: [
        { value: '500+', label: 'Students Trained' },
        { value: '20+', label: 'Expert Courses' },
        { value: '95%', label: 'Placement Rate' },
        { value: '4.9★', label: 'Learner Rating' },
    ],
};

/** Mirrors the OfferCatalog Course list in the JSON-LD. */
export const COURSES = [
    {
        title: 'Flutter Development',
        description: "Build cross-platform mobile apps with Google's Flutter.",
        image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=400',
        alt: 'Flutter development course at Hox Infotech',
    },
    {
        title: 'MERN Stack',
        description: 'Learn MongoDB, Express.js, React, and Node in one complete package.',
        image: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=400',
        alt: 'MERN Stack course at Hox Infotech',
    },
    {
        title: 'Data Science',
        description: 'Master Python, Pandas, and Machine Learning fundamentals.',
        image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400',
        alt: 'Data Science course at Hox Infotech',
    },
    {
        title: 'UI/UX Design',
        description: 'Create stunning, user-friendly interfaces with Figma and Sketch.',
        image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400',
        alt: 'UI/UX design course at Hox Infotech',
    },
    {
        title: 'Digital Marketing',
        description: 'SEO, Social Media, and Analytics to grow any business online.',
        image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=400',
        alt: 'Digital marketing course at Hox Infotech',
    },
    {
        title: 'Python Programming',
        description: "Master Python, the world's most beginner-friendly programming language.",
        image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=400',
        alt: 'Python programming course at Hox Infotech',
    },
    {
        title: 'Java | J2EE Programming',
        description: "Java, world's popular, platform-independent languages.",
        image: 'https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=400',
        alt: 'Java and J2EE programming course at Hox Infotech',
    },
];

/** `day` is replaced client-side with tomorrow's date — see useTomorrowLabel(). */
export const LIVE_SESSIONS = [
    {
        title: 'Flutter Q&A Session',
        time: '6:00 PM IST',
        image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=400',
        alt: 'Hox Infotech live Flutter class',
    },
    {
        title: 'MERN Stack Workshop',
        time: '7:30 PM IST',
        image: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=400',
        alt: 'Hox Infotech live MERN Stack workshop',
    },
    {
        title: 'Data Science AMA',
        time: '5:00 PM IST',
        image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400',
        alt: 'Hox Infotech live Data Science session',
    },
    {
        title: 'Blockchain Fundamentals Live',
        time: '9:00 PM IST',
        image: 'https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg?auto=compress&cs=tinysrgb&w=400',
        alt: 'Hox Infotech live Blockchain fundamentals class',
    },
    {
        title: 'UI/UX Design Live',
        time: '8:00 PM IST',
        image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400',
        alt: 'Hox Infotech live UI/UX design class',
    },
];

export const PROJECTS = [
    {
        title: 'Online Course Platform',
        description: 'A full-stack platform built using MERN and Flutter for mobile access.',
        image: 'https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=600',
        alt: 'Online course platform project built by Hox Infotech students',
    },
    {
        title: 'Data Dashboard',
        description: 'Interactive dashboard for analytics using Python, Pandas, and Plotly.',
        image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=600',
        alt: 'Data analytics dashboard project built at Hox Infotech',
    },
    {
        title: 'E-Commerce App',
        description: 'Cross-platform shopping app with payment gateway integration.',
        image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=600',
        alt: 'Cross-platform e-commerce app project built at Hox Infotech',
    },
];

export const AI_TUTOR = {
    eyebrow: 'EdTech Intelligence',
    description:
        'A personalized learning ecosystem for schools, blending adaptive content, progress intelligence, teacher dashboards, and student engagement loops in one premium platform.',
    highlights: [
        'Adaptive learning paths powered by AI insights',
        'Teacher dashboards with live progress visibility',
        'Student engagement modules with smart nudges',
        'Scalable school-wide architecture and reporting',
    ],
    demoMessage: "Hi! I'd like to request a demo of the AI Tutor platform.",
    projectUrl: 'https://www.hoxaitutor.com/',
};

export const AI_TUTOR_FEATURE_GROUPS = [
    {
        eyebrow: 'Learning & Teaching',
        title: 'Quick Learning & Teaching Tools',
        description: 'Everything teachers and students need to learn faster and teach smarter.',
        items: [
            {
                icon: '🧠',
                title: 'Quiz Engine',
                description: 'Interesting quizzes that adapt to how well the student answers.',
            },
            {
                icon: '🎯',
                title: 'Weak Spot Finder',
                description: 'Instantly catches where a student struggles so they get fast help.',
            },
            {
                icon: '📊',
                title: 'Progress Trackers',
                description: 'Easy charts to view goals, grades, and topic accuracy over time.',
            },
            {
                icon: '📝',
                title: 'Exam Builder',
                description: 'Create tests and manage large question banks in minutes.',
            },
            {
                icon: '🗂️',
                title: 'Data Managers',
                description: 'Safely groups student scores, access controls, and lesson maps.',
            },
        ],
    },
    {
        eyebrow: 'Connected Campus',
        title: 'More Features You Get Today',
        description: 'A complete platform that keeps classrooms, offices, and families in sync.',
        items: [
            {
                icon: '📹',
                title: 'Live Online Classes',
                description: 'Students and teachers together in real time.',
            },
            {
                icon: '⏯️',
                title: 'Recorded Classes',
                description: 'Replay past lessons anytime to review hard topics.',
            },
            {
                icon: '💳',
                title: 'Digital Fee Hub',
                description: 'Quick, safe online payments with simple tracking.',
            },
            {
                icon: '📸',
                title: 'Smart Camera Attendance',
                description: 'Instant presence logs and quick missing alerts.',
            },
            {
                icon: '🚌',
                title: 'Live Bus Tracker',
                description: 'Parents see exactly where the school bus is.',
            },
            {
                icon: '🖥️',
                title: 'AI Smart Boards & Live Views',
                description: 'Interactive screens and secure streams for parents.',
            },
        ],
    },
    {
        eyebrow: 'Student Engagement',
        title: 'Fun Ways to Keep Students Learning',
        description: 'Turning everyday study into rewarding, game-like habits.',
        narrow: true,
        items: [
            {
                icon: '🔥',
                title: 'Performance Streaks',
                description: 'Daily study habits earn rewards that keep students excited.',
            },
            {
                icon: '🏅',
                title: 'Game Points & Badges',
                description: 'Schoolwork becomes fun challenges with virtual prizes.',
            },
            {
                icon: '🤖',
                title: '24/7 AI Tutor Friend',
                description: 'A friendly helper always ready to explain hard homework.',
            },
        ],
    },
    {
        eyebrow: 'For Families',
        title: 'No More Extra Tuition Classes',
        description: 'The AI Tutor does the after-school work, so families save more.',
        narrow: true,
        accent: true,
        items: [
            {
                icon: '🎓',
                title: 'No Extra Classes Needed',
                description: "With our AI Tutor, students don't need outside tuition after school.",
            },
            {
                icon: '💰',
                title: 'Saves Money',
                description: 'Parents save a lot on expensive extra tutoring fees.',
            },
            {
                icon: '⏱️',
                title: 'Saves Time & Energy',
                description: 'No more travel to learning centers after a long school day.',
            },
        ],
    },
];

export const ADODAD = {
    eyebrow: 'Marketplace Systems',
    description:
        'A scalable multi-category marketplace platform engineered for flexible catalog growth, secure transactions, and a polished shopper-to-admin experience across every touchpoint.',
    highlights: [
        'Multi-category catalog and vendor-ready structure',
        'Conversion-focused product discovery and checkout UX',
        'Admin dashboards for inventory, sales, and workflows',
        'API-ready architecture for growth and integrations',
    ],
    demoMessage: "Hi! I'd like to request a demo of the AdoDad marketplace platform.",
};

/** `icon` keys resolve against the map in components/ServiceIcon.jsx. */
export const SERVICES = [
    {
        icon: 'code',
        title: 'Web Development',
        description: 'Custom, responsive websites using the latest technologies like React, Vue, and more.',
    },
    {
        icon: 'mobile',
        title: 'Mobile App Development',
        description: 'Cross-platform mobile apps using Flutter or React Native tailored for your business.',
    },
    {
        icon: 'design',
        title: 'UI/UX Design',
        description: 'Crafting intuitive and engaging user experiences with modern design tools like Figma.',
    },
    {
        icon: 'marketing',
        title: 'Digital Marketing',
        description: 'Improve online visibility with SEO, social media campaigns, and performance tracking.',
    },
];

export const ABOUT = {
    image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600',
    imageAlt: 'The Hox Infotech team collaborating on technology projects',
    mission:
        'To inspire and nurture talent by providing industry-relevant learning experiences and delivering world-class technology solutions that drive business growth and societal progress.',
    values: [
        { name: 'Innovation', description: 'Embracing creativity and continuous improvement.' },
        { name: 'Integrity', description: 'Upholding transparency and ethical practices.' },
        { name: 'Excellence', description: 'Delivering top-notch solutions and training programs.' },
        { name: 'Impact', description: 'Creating measurable value for students and businesses alike.' },
    ],
    reasons: [
        'Certified Trainers and Industry Experts',
        'Project-Centric Learning Modules',
        'Customized Software Solutions',
        'Global Clientele and Proven Track Record',
        'Placement Assistance and Career Development',
    ],
};

export const FOOTER_SECTIONS = [
    {
        heading: 'Company',
        links: [
            { label: 'About Hox Infotech', href: '#about' },
            { label: 'Services', href: '#services' },
            { label: 'FAQ', href: '#faq' },
        ],
    },
    {
        heading: 'Courses',
        links: [
            { label: 'Flutter', href: '#courses' },
            { label: 'MERN Stack', href: '#courses' },
            { label: 'Data Science', href: '#courses' },
            { label: 'UI/UX Design', href: '#courses' },
        ],
    },
    {
        heading: 'Contact Us',
        links: [
            { label: CONTACT.email, href: `mailto:${CONTACT.email}` },
            { label: CONTACT.phone, href: `tel:${CONTACT.phoneHref}` },
        ],
    },
];

/** Mirrors the `sameAs` array in the JSON-LD (Twitter is still a placeholder). */
export const SOCIAL_LINKS = [
    { label: 'Twitter', href: 'https://twitter.com/', ariaLabel: null },
    {
        label: 'Facebook',
        href: 'https://www.facebook.com/profile.php?id=61577359102186',
        ariaLabel: 'Hox Infotech on Facebook',
    },
    {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/company/107512953/',
        ariaLabel: 'Hox Infotech on LinkedIn',
    },
];

export const QUICK_MESSAGES = [
    {
        label: '💻 Course Information',
        message: "Hi! I'm interested in your courses. Can you provide more information?",
    },
    {
        label: '🎯 Placement Assistance',
        message: "I'd like to know about placement assistance after course completion.",
    },
    {
        label: '📺 Live Sessions Schedule',
        message: 'Can you tell me about your live sessions and schedule?',
    },
    {
        label: '💰 Fees & Payment Options',
        message: 'I need information about course fees and payment options.',
    },
    {
        label: '🚀 Custom Development Services',
        message: 'I want to discuss custom development services for my business.',
    },
];

export const START_CHAT_MESSAGE = "Hi! I'd like to know more about Hox Infotech.";
