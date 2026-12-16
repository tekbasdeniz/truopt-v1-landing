import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import ContactForm from "@/components/sections/contact-form";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const contactSeo = {
  en: {
    title: "Contact TruOpt.ai | Google Ads Optimization Software Demo",
    description: "Book a 15-minute demo of TruOpt.ai’s Google Ads optimization software. Explore AI audits, Guardian alerts and how your team approves changes.",
    url: "https://www.truopt.ai/contact",
  },
  tr: {
    title: "TruOpt.ai İletişim | Google Ads Optimizasyon Yazılımı Demosu",
    description: "TruOpt.ai için 15 dakikalık bir demo planlayın. Google Ads hesap denetimlerini, Guardian uyarılarını ve ekibinizin önerileri nasıl onayladığını inceleyin.",
    url: "https://www.truopt.ai/tr/contact",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const seo = locale === "tr" ? contactSeo.tr : contactSeo.en;
  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical: seo.url,
      languages: {
        en: contactSeo.en.url,
        tr: contactSeo.tr.url,
        "x-default": contactSeo.en.url,
      },
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: seo.url,
      siteName: "TruOpt.ai",
      locale: locale === "tr" ? "tr_TR" : "en_US",
      type: "website",
    },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-24 md:pt-32">
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
