import { Component, ErrorInfo, ReactNode } from 'react';
import { UI_TRANSLATIONS } from '../i18n/translations';
import { Locale } from '../i18n/types';

interface ErrorBoundaryProps {
  children: ReactNode;
  locale?: Locale;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  public state: ErrorBoundaryState = {
    hasError: false,
  };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Uncaught UI error:', error, info);
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      const t = UI_TRANSLATIONS[this.props.locale ?? 'en'];
      return (
        <div className="min-h-screen flex items-center justify-center px-6 bg-[#FAF8F5] dark:bg-[#0F1115] text-stone-900 dark:text-stone-100">
          <div className="max-w-md rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 p-6 shadow-sm">
            <h1 className="font-serif text-2xl font-semibold mb-2">
              {t.errorBoundaryTitle}
            </h1>
            <p className="text-sm text-stone-600 dark:text-stone-400 mb-4">
              {t.errorBoundaryBody}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white hover:bg-stone-700 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-300"
            >
              {t.errorBoundaryReload}
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
