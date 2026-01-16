import { UploadIcon, VideoIcon, ZapIcon } from 'lucide-react';

export const featuresData = [
    {
        icon: <UploadIcon className="w-6 h-6" />,
        title: 'Smart Upload',
        desc: 'Drag and drop your assets. We auto-optimize formats and sizes.'
    },
    {
        icon: <ZapIcon className="w-6 h-6" />,
        title: 'Instant Generation',
        desc: 'Optimized models deliver output in seconds with great fidelity.'
    },
    {
        icon: <VideoIcon className="w-6 h-6" />,
        title: 'Video Synthesis',
        desc: 'Bring product shots to life with short-form, social-ready videos.'
    }
];

export const plansData = [
    {
        id: 'starter',
        name: 'Starter',
        price: '499',
        desc: 'Try the platform at no cost.',
        credits: 25,
        features: [
            '25 Credits',
            'Standard Quality',
            'No Watermark',
            'Slower Generation Speed',
            'Email Support'
        ]
    },
    {
        id: 'pro',
        name: 'Pro',
        price: '1,499',
        desc: 'Creators & small teams.',
        credits: 80,
        features: [
            '80 Credits',
            'HD Quality',
            'No Watermark',
            'Video Generation',
            'Priority Support'
        ],
        popular: true
    },
    {
        id: 'ultra',
        name: 'Ultra',
        price: '3,999',
        desc: 'Scale across teams and agencies.',
        credits: 300,
        features: [
            '300 Credits',
            'FHD Quality',
            'No Watermark',
            'Fast Generation Speed',
            'Chat + Email Support'
        ]
    }
];

export const faqData = [
    {
        question: 'What does your AI UGC ads platform do?',
        answer: 'Our platform uses AI to generate high-performing user-generated style ads, including scripts, visuals, and variations optimized for different platforms and audiences.'
    },
    {
        question: 'Who is this product for?',
        answer: 'It is built for brands, marketers, agencies, and e-commerce businesses looking to scale ad creation quickly without relying on creators or costly production.'
    },
    {
        question: 'How long does it take to generate ads?',
        answer: 'Ads can be generated in minutes. Simply input your product details and preferences, and our AI creates multiple ready-to-use UGC-style ads instantly.'
    },
    {
        question: 'Can I customize the generated ads?',
        answer: 'Yes. You can edit scripts, visuals, hooks, CTAs, and formats to match your brand voice and platform requirements.'
    },
    {
        question: 'Which platforms are supported?',
        answer: 'We support ads optimized for platforms like TikTok, Instagram Reels, YouTube Shorts, and Meta ads, with continuous updates for new formats.'
    }
];


export const footerLinks = [
    {
        title: "Quick Links",
        links: [
            { name: "Home", url: "#" },
            { name: "Features", url: "#" },
            { name: "Pricing", url: "#" },
            { name: "FAQ", url: "#" }
        ]
    },
    {
        title: "Legal",
        links: [
            { name: "Privacy Policy", url: "#" },
            { name: "Terms of Service", url: "#" }
        ]
    },
    {
        title: "Connect",
        links: [
            { name: "Twitter", url: "#" },
            { name: "LinkedIn", url: "#" },
            { name: "GitHub", url: "#" }
        ]
    }
];