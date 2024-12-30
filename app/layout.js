import '/styles/globals.css'
import '/styles/style.css'
import { Toaster } from 'react-hot-toast'
import { getServerSession } from 'next-auth';
import { AuthProvider } from '@/lib';
import seoMeta from '@/lib/seoMeta';
import InternetCheck from '@/utils/InternentCheck';
import NextTopLoader from 'nextjs-toploader';
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from "@vercel/speed-insights/next"
import ReduxProvider from '@/redux/ReduxProvider';
import { FetchPublic } from '@/utils/fetchPublic';

export const metadata = seoMeta(0)

export default async function RootLayout({ children }) {

  const session = await getServerSession()

  return (
    <html lang="en">

      <head>
        <link rel="icon" href="/images/favicon.png" sizes="any" />
        <link rel="shortcut icon" href="/images/favicon.png" type="image/x-icon" />
        <link rel="apple-touch-icon" href="/images/favicon.png" sizes="any" />

        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css" integrity="sha512-Kc323vGBEqzTmouAECnVceyQqyqdsSiqLQISBL29aUW4U/M7pSPA/gEUZQqv1cwx4OnYxTxve5UMg5GT6L4JJg==" crossorigin="anonymous" referrerpolicy="no-referrer" />
      </head>

      <body className={`debug-screens custom-scrollbar`} >

        <AuthProvider session={session}>

          <ReduxProvider>

            <NextTopLoader
              color="#8C48EC"
            />

            {children}

            <InternetCheck />

            <Analytics />

            <SpeedInsights />


            <FetchPublic />

          </ReduxProvider>

        </AuthProvider>


        <Toaster
          position="top-center"
          reverseOrder={false}
        />

      </body>

    </html>
  );
}
