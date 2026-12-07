import type { Metadata } from "next";
import Script from "next/script";
import SiteWhatsAppButton from "../components/SiteWhatsAppButton";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://kaysotech.com.ng"),
  title: "Kaysotech | Web Development, Mobile Apps & Software Solutions",
  description:
    "Kaysotech is a software development company specializing in custom websites, mobile apps, e-commerce solutions, and business automation, with hands-on training and mentorship.",
  keywords:
    "web development company, app development, software development, e-commerce solutions, business automation, web design, tech training, mentorship",
  authors: [{ name: "Kaysotech" }],
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    title: "Kaysotech | Web & Software Development Company",
    description:
      "Custom websites, mobile apps, e-commerce solutions and business automation for startups and businesses.",
    type: "website",
    url: "/",
    images: ["/assets/img/kaysotech.png"],
  },
  twitter: {
    card: "summary_large_image",
    site: "@kaysotech",
    title: "Kaysotech | Web & Software Development Company",
    description:
      "Custom websites, mobile apps, e-commerce solutions and business automation for startups and businesses.",
    images: ["/assets/img/kaysotech.png"],
  },
  icons: { icon: "/assets/img/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="/assets/vendor/bootstrap/css/bootstrap.min.css"
        />
        <link
          rel="stylesheet"
          href="/assets/vendor/bootstrap-icons/bootstrap-icons.css"
        />
        <link rel="stylesheet" href="/assets/vendor/aos/aos.css" />
        <link
          rel="stylesheet"
          href="/assets/vendor/glightbox/css/glightbox.min.css"
        />
        <link rel="stylesheet" href="/assets/css/style.css?v=nextjs-fix-1" />
      </head>
        <body>
          <noscript>
            <iframe
              src="https://www.googletagmanager.com/ns.html?id=GTM-W336Q359"
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
          <Script id="google-tag-manager" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-W336Q359');`}
          </Script>
          {children}
          <SiteWhatsAppButton />
        </body>
      </html>
  );
}
