import { site } from '@/content/site';

export default function Home() {
  return (
    <main id="main" className="mx-auto max-w-[1200px] px-5 md:px-10">
      <h1 id="top">Guillem Vila</h1>
      {site.sections.map((id) => (
        <section key={id} id={id} className="min-h-screen" />
      ))}
    </main>
  );
}
