
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { CATEGORIES } from "@/lib/categories";
import BreakingTicker from "@/components/BreakingTicker";

const siteName = "AP Today News 24";
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://aptodaynews24.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default:
      "AP Today News 24 | उत्तराखंड, देहरादून और ताज़ा हिंदी समाचार",
    template: "%s | AP Today News 24",
  },

  description:
    "AP Today News 24 पर पढ़ें उत्तराखंड, देहरादून, भारत और दुनिया की ताज़ा हिंदी खबरें। ब्रेकिंग न्यूज़, राजनीति, खेल, शिक्षा, बिज़नेस, मनोरंजन और टेक्नोलॉजी की खबरें।",

  applicationName: siteName,

  keywords: [
    // Brand keywords
    "AP Today News 24",
    "AP Today News",
    "AP Today Hindi News",
    "AP Today News Uttarakhand",

    // Hindi news keywords
    "Hindi News",
    "Latest Hindi News",
    "Breaking News Hindi",
    "Aaj Ki Taaza Khabar",
    "आज की ताजा खबर",
    "ताज़ा हिंदी समाचार",
    "लेटेस्ट हिंदी न्यूज़",
    "ब्रेकिंग न्यूज़ हिंदी",
    "आज की बड़ी खबरें",
    "राष्ट्रीय समाचार",

    // Location-based keywords
    "Uttarakhand News",
    "Dehradun News",
    "उत्तराखंड समाचार",
    "उत्तराखंड की ताजा खबर",
    "देहरादून समाचार",
    "देहरादून की ताजा खबर",
    "उत्तराखंड ब्रेकिंग न्यूज़",
    "हरिद्वार समाचार",
    "ऋषिकेश समाचार",
    "हल्द्वानी समाचार",
    "रुद्रपुर समाचार",
    "गढ़वाल समाचार",
    "कुमाऊं समाचार",

    // News categories
    "India News Hindi",
    "Politics News Hindi",
    "Uttarakhand Politics News",
    "Business News Hindi",
    "Sports News Hindi",
    "Education News Hindi",
    "Entertainment News Hindi",
    "Technology News Hindi",
    "भारत की खबरें",
    "राजनीति समाचार",
    "खेल समाचार",
    "शिक्षा समाचार",
    "बिज़नेस न्यूज़",
    "मनोरंजन समाचार",
    "टेक्नोलॉजी न्यूज़",

    // Digital news content
    "Hindi Live News",
    "Latest News Updates",
    "Uttarakhand Live News",
    "Hindi News Headlines",
    "आज की मुख्य खबरें",
    "ताजा समाचार ऑनलाइन",
  ],

  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "hi_IN",
    url: siteUrl,
    siteName,
    title:
      "AP Today News 24 | उत्तराखंड और ताज़ा हिंदी खबरें",
    description:
      "उत्तराखंड, देहरादून, भारत, राजनीति, खेल, शिक्षा और बिज़नेस की ताज़ा हिंदी खबरें पढ़ें AP Today News 24 पर।",
  },

  twitter: {
    card: "summary_large_image",
    title: "AP Today News 24 | ताज़ा हिंदी समाचार",
    description:
      "उत्तराखंड और देश की ताज़ा हिंदी खबरें, ब्रेकिंग न्यूज़ और लाइव अपडेट।",
  },

  category: "news",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <body>
        <header className="site-header">
          {/* Top Strip */}
          <div className="top-strip">
            <div className="container top-strip-inner">
              <span>आपकी आवाज़, आपकी खबर</span>

              <span>
                {new Intl.DateTimeFormat("hi-IN", {
                  dateStyle: "full",
                  timeZone: "Asia/Kolkata",
                }).format(new Date())}
              </span>
            </div>
          </div>

          {/* Website Branding */}
          <div className="container masthead">
            <Link
              href="/"
              className="brand"
              aria-label="AP Today News 24 Home"
            >
              <span className="brand-mark">AP</span>

              <span>
                {siteName}
                <small>सच के साथ, सबसे पहले</small>
              </span>
            </Link>

           
          </div>

          {/* Navigation */}
          <nav className="main-nav" aria-label="मुख्य नेविगेशन">
            <div className="container nav-inner">
              <Link href="/">होम</Link>

              {CATEGORIES.map((category) => (
                <Link
                  key={category.slug}
                  href={`/category/${category.slug}`}
                >
                  {category.label}
                </Link>
              ))}
            </div>
          </nav>
          <BreakingTicker />
        </header>

        {/* Main Page Content */}
        <main>{children}</main>

        {/* Footer */}
        <footer className="site-footer">
          <div className="container footer-inner">
            <div>
              <Link href="/" className="footer-brand">
                {siteName}
              </Link>

              <p>खबर वही, जो आपके लिए ज़रूरी हो।</p>
              <p>उत्तराखंड से देश तक, हर खबर पर नज़र।</p>
            </div>

            <div className="footer-links">
              <Link href="/">होम</Link>
            </div>

            <small>
              © {new Date().getFullYear()} {siteName}. सर्वाधिकार सुरक्षित।
            </small>
          </div>
        </footer>
      </body>
    </html>
  );
}