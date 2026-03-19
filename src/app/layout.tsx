import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
});

export const metadata: Metadata = {
  title: 'JobGPT — Free ATS Resume Scanner',
  description:
    'Find out if your resume gets past ATS filters. Upload your resume and a job description URL — get your ATS score + missing keywords in 30 seconds. No account needed.',
  openGraph: {
    title: 'JobGPT — Free ATS Resume Scanner',
    description: 'Get your ATS score in 30 seconds. No account needed.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} font-sans bg-white text-gray-900 antialiased`}>
        <nav className="border-b border-gray-100">
          <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
            <a href="/" className="font-bold text-xl text-gray-900">
              Job<span className="text-indigo-600">GPT</span>
            </a>
            <a
              href="/scan"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              Free scan →
            </a>
          </div>
        </nav>
        {children}
        <footer className="border-t border-gray-100 mt-20 py-8 text-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} JobGPT · Built for job seekers in the USA</p>
        </footer>
      </body>
    </html>
  );
}
