import { ImageResponse } from 'next/og';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : 'es');
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', background: '#000', color: '#ededed', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, gap: 24 }}>
        <div style={{ fontSize: 28, color: '#c4a7e7', fontFamily: 'monospace' }}>./GV2027</div>
        <div style={{ fontSize: 96, fontWeight: 600, letterSpacing: -3 }}>Guillem Vila.</div>
        <div style={{ fontSize: 36, opacity: 0.8 }}>{dict.hero.role}</div>
      </div>
    ),
    size,
  );
}
