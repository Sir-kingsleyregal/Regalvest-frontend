import '/styles/globals.css'
import '/styles/style.css'
import { Toaster } from 'react-hot-toast'

export const metadata = {
  title: "Regal vest",
  description: "Crypto currency investment platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" sizes="any" />
        <link rel="apple-touch-icon" href="/favicon.svg" sizes="any" />
      </head>
      <body className={`debug-screens custom-scrollbar `} >
          {children}
          <Toaster
            position="top-center"
            reverseOrder={false}
          />
      </body>
    </html>
  );
}
