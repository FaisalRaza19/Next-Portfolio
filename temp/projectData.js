export const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'web', label: 'Web' },
    { id: 'backend', label: 'Backend' },
];

export const allProjects = [
    {
        id: '1',
        title: 'Trendlama – E-commerce Platform',
        category: 'fullstack',
        shortDescription: 'Scalable multi-vendor e-commerce platform with real-time order tracking and payment integration.',
        LongDescription: `Built an event-driven e-commerce platform that allows multiple vendors to sell products, with real-time order tracking and secure payments. Designed for scalability and reliability, deployed on AWS with Docker and CI/CD pipelines to ensure smooth operations for growing businesses.`,
        keyFeatures: [
            'Multi-vendor product management',
            'Stripe payment integration',
            'Real-time order notifications',
            'Admin dashboard with analytics',
            'Microservices architecture with Kafka events',
        ],
        tags: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Kafka', 'Stripe', 'Docker', 'AWS'],
        image: "/pic2.png",
        demo: 'http://trendlama-client.duckdns.org/',
        github: 'https://github.com/FaisalRaza19/E-commerce-MonoRepo'
    },
    {
        id: '2',
        title: 'DLD – Legal Management SaaS',
        category: 'fullstack',
        shortDescription: 'Platform for law firms to manage cases, hearings, and client communications efficiently.',
        LongDescription: `Developed a secure legal management system for law firms, supporting multiple roles, automated hearing reminders, and document management. Hosted on cloud infrastructure with CI/CD pipelines for reliable performance, helping legal professionals save time and reduce errors.`,
        keyFeatures: [
            'Role-based dashboards (Lawyers, Firms)',
            'Automated hearings and notifications',
            'Document management and secure access',
            'Cloud deployment with CI/CD',
        ],
        tags: ['Next.js', 'React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
        image: "/pic1.jpg",
        demo: 'https://qazi-law.vercel.app/',
        github: 'https://github.com/FaisalRaza19/dld-web-app'
    },
    {
        id: '3',
        title: 'Job Portal – Real-Time Hiring Platform',
        category: 'fullstack',
        shortDescription: 'Job platform connecting employers and candidates with AI suggestions and real-time chat.',
        LongDescription: `Created a business-ready job portal with live chat, AI skill suggestions, and role-based authentication. Deployed on cloud infrastructure to ensure scalability, reliability, and fast performance for job seekers and employers alike.`,
        keyFeatures: [
            'Role-based access (employer, candidate)',
            'AI-powered skill matching',
            'Real-time chat with media support',
            'Email notifications and tracking',
            'Cloud deployment for scalability',
        ],
        tags: ['React.js', 'Next.js', 'Node.js', 'MongoDB', 'Socket.IO', 'Tailwind CSS', 'JWT', 'OpenAI API'],
        image: '/pic.jpg',
        demo: 'https://job-portal-5882.vercel.app/',
        github: 'https://github.com/FaisalRaza19/Mern_Job_Portal'
    },
    {
        id: '4',
        title: 'Netflix Clone',
        category: 'web',
        shortDescription: 'A responsive Netflix-like streaming UI with movie browsing, search, and category filtering using TMDB API.',
        LongDescription: `Created a Netflix clone web application to explore movies and TV shows with dynamic category filters and search functionality. Integrated TMDB API for real-time movie data. Includes authentication, and a modern responsive UI.`,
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
        LongDescription: `Developed News Monkey, a news app that fetches real-time news articles from NewsAPI. Users can browse by category, read headlines, and navigate to the full articles. Designed with a responsive and clean interface.`,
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
        LongDescription: `Built a Weather App that provides real-time weather updates for any city. Includes temperature, humidity, wind speed, and weather icons. Users can search cities or allow geolocation to get local weather data.`,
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
