import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { LanguageSwitch } from './LanguageSwitch';
import { MobileMenu } from './MobileMenu';
import { NavLinks, type NavItem } from './NavLinks';
import { ThemeToggle } from './ThemeToggle';

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items: NavItem[] = [
    { id: 'experience', label: dict.nav.experience },
    { id: 'projects', label: dict.nav.projects },
    { id: 'about', label: dict.nav.about },
    { id: 'contact', label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg/85 backdrop-blur">
      <nav aria-label={dict.nav.main} className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-5 py-3 md:px-10 md:py-4">
        <a href={`/${locale}#top`} className="inline-flex min-h-11 items-center font-mono text-lg font-medium">./GV2027</a>
        <div className="hidden items-center gap-8 lg:flex">
          <NavLinks items={items} locale={locale} />
          <LanguageSwitch locale={locale} label={dict.nav.language} />
          <ThemeToggle label={dict.nav.theme} />
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <MobileMenu items={items} locale={locale} menuLabel={dict.nav.menu} openLabel={dict.nav.openMenu} closeLabel={dict.nav.closeMenu}>
            <LanguageSwitch locale={locale} label={dict.nav.language} />
            <ThemeToggle label={dict.nav.theme} />
          </MobileMenu>
        </div>
      </nav>
    </header>
  );
}
