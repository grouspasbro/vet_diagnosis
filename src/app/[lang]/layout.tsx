import type { Metadata } from "next";
import { Montserrat, Lora } from "next/font/google";
import "../globals.css";
import { getDictionary } from "@/lib/dictionaries";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const p = await params;
  const dict = await getDictionary(p.lang as 'en' | 'el');
  return {
    title: dict.Metadata.Title,
    description: dict.Metadata.Description,
    icons: {
      icon: '/favicon.ico',
    },
    openGraph: {
      title: dict.Metadata.Title,
      description: dict.Metadata.Description,
      type: 'website',
      locale: p.lang === 'el' ? 'el_GR' : 'en_US',
      siteName: 'Blueprint Vet',
    }
  };
}

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'el' }];
}

export default async function RootLayout(
  props: {
    children: React.ReactNode;
    params: Promise<{ lang: string }>;
  }
) {
  const params = await props.params;
  const { lang } = params;
  const dict = await getDictionary(lang as 'en' | 'el');
  
  return (
    <html lang={lang} className={`${montserrat.variable} ${lora.variable} h-full antialiased scroll-smooth`}>
      <body className="min-h-full flex flex-col font-sans relative">
        <Navbar lang={lang as 'en' | 'el'} navItems={dict.Navigation} />
        <div className="flex-grow">
          {props.children}
        </div>
        <Footer lang={lang as 'en' | 'el'} dictionary={dict} navItems={dict.Navigation} />
      </body>
    </html>
  );
}
