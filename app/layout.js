import '/styles/globals.css'
import '/styles/style.css'
import { Toaster } from 'react-hot-toast'
import { getServerSession } from 'next-auth';
import { AuthProvider } from '@/lib';
import seoMeta from '@/lib/seoMeta';

export const metadata = seoMeta(0)

export default async function RootLayout({ children }) {

  const session = await getServerSession()

  return (
    <html lang="en">

      <head>
        <link rel="icon" href="/images/favicon.png" sizes="any" />
        <link rel="shortcut icon" href="/images/favicon.png" type="image/x-icon" />
        <link rel="apple-touch-icon" href="/images/favicon.png" sizes="any" />
      </head>

      <body className={`debug-screens custom-scrollbar`} >

        <AuthProvider session={session}>
          {children}
        </AuthProvider>

        <Toaster
          position="top-center"
          reverseOrder={false}
        />

      </body>

    </html>
  );
}
