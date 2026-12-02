import { Hero } from '@/components/sections/Hero';
import { Experience } from '@/components/sections/Experience';
import { Projects } from '@/components/sections/Projects';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { notFound } from 'next/navigation';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <main id="main" className="mx-auto max-w-[1200px] px-5 md:px-10">
      <Hero locale={locale} dict={dict} />
      <Experience locale={locale} dict={dict} />
      <Projects locale={locale} dict={dict} />
      <section id="about" className="min-h-screen" />
      <section id="contact" className="min-h-screen" />
    </main>
  );
}
