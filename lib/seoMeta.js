import SeoData from '@/jsons/SeoData';

const SeoMeta = (index) => {

    const currentSeoData = (SeoData && SeoData.length > index) ? SeoData[index] : {};

    return {
        title: {
            default: currentSeoData.LAYOUT_SEO_TITLE || 'Default Title',
            template: "%s | Regal Vest",
        },
        description: currentSeoData.LAYOUT_SEO_DESCRIPTION || 'Default description',
        generator: currentSeoData.LAYOUT_CREATORS || 'Default creator',
        appLinks: {
            web: {
                url: 'http://regal-vest.vercel.app/',
                should_fallback: true
            }
        },
        applicationName: currentSeoData.LAYOUT_APPLICATION_NAME || 'Default App Name',
        referrer: 'origin-when-cross-origin',
        keywords: currentSeoData.LAYOUT_KEYWORDS || 'default, keywords',
        authors: [
            { name: 'Adeoye Solomon', url: 'https://github.com/solomon13693' }
        ],
        creator: currentSeoData.LAYOUT_CREATORS || 'Default creator',
        publisher: 'Adeoye Solomon',
        formatDetection: {
            email: false,
            address: false,
            telephone: false
        },
        metadataBase: new URL(currentSeoData.LAYOUT_URL || 'https://example.com'),
        alternates: {
            canonical: currentSeoData.LAYOUT_URL || 'https://example.com'
        },
        openGraph: {
            title: currentSeoData.LAYOUT_SEO_TITLE || 'Default OG Title',
            description: currentSeoData.LAYOUT_SEO_DESCRIPTION || 'Default OG Description',
            url: currentSeoData.LAYOUT_URL || 'https://example.com',
            siteName: currentSeoData.LAYOUT_APPLICATION_NAME || 'Default Site Name',
            images: [
                {
                    url: '/images/logo.svg',
                    width: 1280,
                    height: 720,
                    alt: currentSeoData.LAYOUT_APPLICATION_NAME || 'Default Alt Text'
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
