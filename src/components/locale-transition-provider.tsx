"use client";

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
} from "react";
import { usePathname, useRouter } from "next/navigation";

type LocaleTransitionContextType = {
  navigate: (url: string) => void;
};

const LocaleTransitionContext = createContext<LocaleTransitionContextType>({
  navigate: () => {},
});

export function useLocaleTransition() {
  return useContext(LocaleTransitionContext);
}

export function LocaleTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const contentRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const isFirstPage = useRef(true);

  useLayoutEffect(() => {
    if (isFirstPage.current) {
      isFirstPage.current = false;
      return;
    }

    const contentAnimation = contentRef.current?.animate(
      [{ opacity: 0.15 }, { opacity: 1 }],
      {
        duration: 2000,
        easing: "cubic-bezier(0.32, 0, 0.18, 1)",
      },
    );
    const curtainAnimation = curtainRef.current?.animate(
      [
        { opacity: 1, offset: 0 },
        { opacity: 1, offset: 0.04 },
        { opacity: 0, offset: 1 },
      ],
      {
        duration: 2000,
        easing: "cubic-bezier(0.32, 0, 0.18, 1)",
      },
    );

    return () => {
      contentAnimation?.cancel();
      curtainAnimation?.cancel();
    };
  }, [pathname]);

  const navigate = useCallback(
    (url: string) => {
      router.replace(url, { scroll: false });
    },
    [router],
  );

  return (
    <LocaleTransitionContext.Provider value={{ navigate }}>
      <div ref={contentRef} className="route-transition-content">
        {children}
      </div>
      <div ref={curtainRef} className="route-fade-curtain" aria-hidden="true" />
    </LocaleTransitionContext.Provider>
  );
}
