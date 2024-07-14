import SeoData from '@/jsons/SeoData';

const SeoMeta = (index) => {

    const currentSeoData = SeoData[index] || {};

    return {
        title: {
            template: "%s | Regal Vest",
            default: currentSeoData.LAYOUT_SEO_TITLE,
        },
        description: currentSeoData.LAYOUT_SEO_DESCRIPTION,
        generator: currentSeoData.LAYOUT_CREATORS,
        appLinks: {
            web: {
                url: 'http://regal-vest.vercel.app/',
                should_fallback: true
            }
        },
        applicationName: currentSeoData.LAYOUT_APPLICATION_NAME,
        referrer: 'origin-when-cross-origin',
        keywords: currentSeoData.LAYOUT_KEYWORDS,
        authors: [
            { name: 'Adeoye Solomon', url: 'https://github.com/solomon13693' }
        ],
        creator: currentSeoData.LAYOUT_CREATORS,
        publisher: 'Adeoye Solomon',
        formatDetection: {
            email: false,
            address: false,
            telephone: false
        },
        metadataBase: new URL(currentSeoData.LAYOUT_URL),
        alternates: {
            canonical: currentSeoData.LAYOUT_URL
        },
        openGraph: {
            title: currentSeoData.LAYOUT_SEO_TITLE,
            description: currentSeoData.LAYOUT_SEO_DESCRIPTION,
            url: currentSeoData.LAYOUT_URL,
            siteName: currentSeoData.LAYOUT_APPLICATION_NAME,
            images: [
                {
                    url: 'images/favicon.png',
                    width: 1280,
                    height: 720,
                    alt: currentSeoData.LAYOUT_APPLICATION_NAME
                }
            ],
            locale: 'en_US',
            type: 'website'
        },
        robots: {
            index: false,
            follow: true,
            nocache: true,
            googleBot: {
                index: true,
                follow: false,
                noimageindex: true,
                'max-video-preview': -1,
                'max-image-preview': 'large',
                'max-snippet': -1
            }
        },
        verification: {
            google: 'google', 
        },
        category: 'technology'
    };
};

export default SeoMeta;
