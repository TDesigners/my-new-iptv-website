export const siteConfig = {
  name: "Ranked IPTV",
  description: "Premium IPTV Access - Watch Anything, Anytime, Anywhere. 15,000+ Live Channels, 50,000+ Movies & Series, Anti-Freeze Servers, 24/7 Support.",
  logo: "/images/logo.svg", // Placeholder for logo
  contactEmail: "support@rankediptv.com",
  whatsappLink: "https://wa.me/YOUR_WHATSAPP_NUMBER", // Replace with actual WhatsApp link
  telegramLink: "https://t.me/YOUR_TELEGRAM_USERNAME", // Replace with actual Telegram link
  renewNowLink: "/plans", // Link to plans page for renewal
  social: {
    facebook: "#",
    twitter: "@RankedIPTV", // Replace with actual Twitter handle
    instagram: "#",
  },
  // SEO Defaults
  seo: {
    title: "Ranked IPTV - Premium Streaming Access",
    description: "Watch Anything, Anytime, Anywhere with Ranked IPTV. Get access to 15,000+ Live Channels, 50,000+ Movies & Series (VOD), Anti-Freeze Servers, and 24/7 Support.",
    keywords: "IPTV, streaming, live TV, movies, series, VOD, premium IPTV, online TV channels",
    openGraph: {
      type: "website",
      locale: "en_US",
      url: "https://www.rankediptv.com", // Replace with actual domain
      siteName: "Ranked IPTV",
      images: [
        {
          url: "/og-image.jpg", // Placeholder for OpenGraph image
          width: 1200,
          height: 630,
          alt: "Ranked IPTV - Premium Streaming Access",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@RankedIPTV", // Replace with actual Twitter handle
      creator: "@RankedIPTV", // Replace with actual Twitter handle
    },
  },
};