import SeoData from '@/jsons/SeoData';

const SeoMeta = (index) => {

    const currentSeoData = (SeoData && SeoData.length > index) ? SeoData[index] : {};

    return {
        title: {
            template: "%s | Regal Vest",
            default: currentSeoData.LAYOUT_SEO_TITLE || 'Regal Vest',
        },
        description: currentSeoData.LAYOUT_SEO_DESCRIPTION || 'Default description',
        generator: currentSeoData.LAYOUT_CREATORS || 'Adeoye Solomon',
        appLinks: {
            web: {
                url: 'http://regal-vest.vercel.app/',
                should_fallback: true
            }
        },
        applicationName: currentSeoData.LAYOUT_APPLICATION_NAME || 'Regal Vest',
        referrer: 'origin-when-cross-origin',
        keywords: currentSeoData.LAYOUT_KEYWORDS || 'Regal Vest, Regal, Investment, Vest, Crypto',
        authors: [
            { name: 'Adeoye Solomon', url: 'https://github.com/solomon13693' }
        ],
        creator: currentSeoData.LAYOUT_CREATORS || 'Adeoye Solomon',
        publisher: 'Adeoye Solomon',
        formatDetection: {
            email: false,
            address: false,
            telephone: false
        },
        metadataBase: new URL(currentSeoData.LAYOUT_URL || 'http://regal-vest.vercel.app/'),
        alternates: {
            canonical: currentSeoData.LAYOUT_URL || 'http://regal-vest.vercel.app/'
        },
        openGraph: {
            title: currentSeoData.LAYOUT_SEO_TITLE || 'Default OG Title',
            description: currentSeoData.LAYOUT_SEO_DESCRIPTION || '',
            url: currentSeoData.LAYOUT_URL || 'http://regal-vest.vercel.app/',
            siteName: currentSeoData.LAYOUT_APPLICATION_NAME || 'Regal Vest',
            images: [
                {
                    url: '/images/logo.svg',
                    width: 1280,
                    height: 720,
                    alt: currentSeoData.LAYOUT_APPLICATION_NAME || 'Regal Vest'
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
