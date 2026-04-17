import { getDictionary } from "@/lib/dictionaries";
import { libraryData } from "@/lib/data/library";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  const paths = [];
  for (const lang of ['en', 'el']) {
    for (const article of libraryData) {
      paths.push({ lang, slug: article.id });
    }
  }
  return paths;
}

export default async function ArticlePage(props: { params: Promise<{ lang: 'en' | 'el', slug: string }> }) {
  const p = await props.params;
  const lang = p.lang;
  const dict = await getDictionary(lang);
  
  const article = libraryData.find(a => a.id === p.slug);
  if (!article) notFound();

  return (
    <main className="flex flex-col bg-white min-h-screen pt-32 pb-24">
      <div className="max-w-[1000px] w-full mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center text-xs tracking-widest uppercase font-bold text-charcoal-light mb-12">
          <Link href={`/${lang}`} className="hover:text-green-sage transition-colors">{dict.Navigation.Home}</Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <Link href={`/${lang}/library`} className="hover:text-green-sage transition-colors">{dict.Navigation.Library}</Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <span className="text-green-sage truncate">{article.title[lang]}</span>
        </nav>

        {/* Header */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-charcoal mb-8 leading-tight">
          {article.title[lang]}
        </h1>
        
        <div className="flex items-center space-x-4 mb-12">
           <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-green-sage bg-medical-white px-4 py-2 rounded-full border border-gray-100">
             {dict.Library.Categories[article.category as keyof typeof dict.Library.Categories]}
           </span>
           <span className="text-sm text-charcoal-light font-mono tracking-widest">{article.date}</span>
        </div>

        {/* Large Image */}
        <div className="w-full h-[400px] md:h-[600px] relative rounded-3xl overflow-hidden shadow-2xl mb-16">
          <Image 
            src={article.image}
            alt={article.title[lang]}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Placeholder Content */}
        <div className="bg-medical-white p-12 md:p-24 rounded-3xl text-center border border-gray-100 mb-16">
          <h2 className="text-2xl md:text-3xl font-sans font-bold text-charcoal mb-4">
             {dict.Library.ComingSoon}
          </h2>
          <p className="text-charcoal-light font-light text-lg max-w-2xl mx-auto">
             {article.summary[lang]}
          </p>
        </div>

        {/* Back Button */}
        <div className="flex justify-center">
          <Link href={`/${lang}/library`} className="inline-flex items-center justify-center px-8 py-4 bg-charcoal text-white hover:bg-green-sage transition-colors duration-300 text-xs tracking-widest uppercase font-bold rounded-sm shadow-md">
            <ArrowLeft className="w-4 h-4 mr-3" />
            {dict.Library.Back}
          </Link>
        </div>

      </div>
    </main>
  );
}
