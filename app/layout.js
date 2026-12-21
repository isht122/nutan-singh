import "./globals.css";
import { siteData } from "@/data";

// Browser tab title and description pulled from data.js
export const metadata = {
  title: siteData.pageTitle,
  description: siteData.pageDescription,
};

// Tiny script that checks your saved dark/light mode before the page paints
// so the screen never flashes the wrong color on refresh.
const themeScript = `
  (function () {
    try {
      var saved = localStorage.getItem('theme');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (saved === 'dark' || (!saved && prefersDark)) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased min-h-screen overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
