export const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'web', label: 'Web' },
    { id: 'backend', label: 'Backend' },
];

export const allProjects = [
    {
        id: '1',
        title: 'MERN Job Portal',
        category: 'fullstack',
        shortDescription: 'A full-featured job portal for employers and job seekers with real-time chat and AI-powered skill suggestions.',
        LongDescription: `Built a **responsive job portal** using MERN stack with features for employers and job seekers. Includes AI-powered skill suggestions, resume uploads, email notifications, real-time chat, and application tracking. Optimized for performance and scalability with modern UI/UX design.`,
        keyFeatures: [
            'Role-based authentication and email verification',
            'Post, edit, delete jobs (employers)',
            'Apply, save, and track applications (job seekers)',
            'Real-time chat with media support (text, voice, images, videos)',
            'AI skill suggestions using OpenAI GPT API',
            'Email notifications for application updates',
        ],
        tags: [
            'React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB',
            'Socket.IO', 'Tailwind CSS', 'JWT', 'Nodemailer', 'Cloudinary', 'OpenAI API'
        ],
        image: '/pic.jpg',
        demo: 'https://job-portal-5882.vercel.app/',
        github: 'https://github.com/FaisalRaza19/Mern_Job_Portal'
    },
    {
        id: '2',
        title: 'DLD – Digital Law & Legal Management',
        category: 'fullstack',
        shortDescription: 'A modern web platform for lawyers, and law firms to manage cases, hearings, and communication efficiently.',
        LongDescription: `Developed a **law management platform** for case tracking, hearings, notifications, and secure communications. Supports multiple user roles (Lawyers, Law Firm) with real-time updates and scheduling. Integrated cloud file storage and robust authentication with JWT.`,
        keyFeatures: [
            'Separate dashboards for Lawyers, Law Firm',
            'Case creation, editing, tracking, and archiving',
            'Hearings calendar with timezone support',
            'Document upload, preview, and management',
            'JWT-based authentication & role-based access'
        ],
        tags: [
            'Next.js', 'React', 'Node.js', 'Express.js', 'MongoDB',
            'Tailwind CSS', 'Agenda',
        ],
        image: "/pic1.jpg",
        demo: 'https://qazi-law.vercel.app/',
        github: 'https://github.com/FaisalRaza19/dld-web-app'
    },
    {
        id: '3',
        title: 'Full-Stack E-commerce Platform',
        category: 'fullstack',
        shortDescription: 'A scalable, multi-vendor e-commerce platform with microservices architecture, payment integration, and admin and client dashboard.',
        LongDescription: `Built an **event-driven e-commerce platform** with a microservices backend, real-time order tracking, and payment processing via Stripe. Includes separate admin and client dashboards, notifications, and full CRUD for products, orders, and users. Deployed with CI/CD pipelines and AWS services.`,
        keyFeatures: [
            'Multi-vendor product management',
            'Payment integration with Stripe',
            'Real-time order tracking and notifications',
            'Admin dashboard with analytics',
            'Microservices architecture with Kafka events',
            'Secure authentication and role management'
        ],
        tags: [
            'React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB',
            'Kafka', 'Socket.IO', 'Stripe', 'Tailwind CSS', 'AWS', 'Docker'
        ],
        image: "/pic2.png",
        demo: 'http://trendlama-client.duckdns.org/',
        github: 'https://github.com/FaisalRaza19/E-commerce-MonoRepo'
    },
    {
        id: '4',
        title: 'Netflix Clone',
        category: 'web',
        shortDescription: 'A responsive Netflix-like streaming UI with movie browsing, search, and category filtering using TMDB API.',
        LongDescription: `Created a **Netflix clone** web application to explore movies and TV shows with dynamic category filters and search functionality. Integrated TMDB API for real-time movie data. Includes authentication, and a modern responsive UI.`,
        keyFeatures: [
            'Browse movies by category',
            'Search movies & TV shows',
            'Watchlist management',
            'Responsive UI with Tailwind CSS',
            'API integration with TMDB'
        ],
        image: "/Pic3.png",
        tags: ['React.js', 'Next.js', 'Tailwind CSS', 'TMDB API', 'Firebase Auth'],
        demo: 'https://netflix-iota-lake.vercel.app',
        github: 'https://github.com/FaisalRaza19/Netflix'
    },
    {
        id: '5',
        title: 'News Monkey',
        category: 'web',
        shortDescription: 'News aggregator app displaying latest news by category with links to real articles using NewsAPI.',
        LongDescription: `Developed **News Monkey**, a news app that fetches real-time news articles from NewsAPI. Users can browse by category, read headlines, and navigate to the full articles. Designed with a responsive and clean interface.`,
        keyFeatures: [
            'Browse news by categories (Sports, Tech, Politics, etc.)',
            'View headlines and article summaries',
            'Navigate to original articles via links',
            'Responsive design for mobile & desktop',
            'Real-time data fetching from NewsAPI'
        ],
        image: "/Pic5.png",
        tags: ['React.js', 'Next.js', 'Tailwind CSS', 'NewsAPI', 'Axios'],
        demo: 'https://news-monkey-smoky-alpha.vercel.app/',
        github: 'https://github.com/FaisalRaza19/News-Monkey'
    },
    {
        id: '6',
        title: 'Weather App',
        category: 'web',
        shortDescription: 'A weather application that fetches current weather data based on user location using OpenWeather API.',
        LongDescription: `Built a **Weather App** that provides real-time weather updates for any city. Includes temperature, humidity, wind speed, and weather icons. Users can search cities or allow geolocation to get local weather data.`,
        keyFeatures: [
            'Real-time weather updates',
            'Search by city or geolocation',
            'Display temperature, humidity, wind, and icons',
            'Responsive design for all devices',
            'OpenWeather API integration'
        ],
        image: "/Pic4.png",
        tags: ['React.js', 'Next.js', 'Tailwind CSS', 'OpenWeather API', 'Axios'],
        demo: 'https://weather-app-in-react-pied.vercel.app',
        github: 'https://github.com/FaisalRaza19/Weather_app-in-react'
    },
];
