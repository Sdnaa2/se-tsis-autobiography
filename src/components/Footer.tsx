import { UITranslations } from '../i18n/types';

interface FooterProps {
  t: UITranslations;
}

export function Footer({ t }: FooterProps) {
  return (
    <footer className="border-t border-stone-200 dark:border-stone-800 py-8 text-xs text-stone-600 dark:text-stone-400">
      <div className="mx-auto flex max-w-4xl flex-col gap-2 px-6 sm:flex-row sm:items-center sm:justify-between">
        <p>{t.footerLeft}</p>
        <p className="font-mono">{t.footerRight}</p>
      </div>
    </footer>
  );
}
