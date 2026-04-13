"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";
import { useRouter } from "next/navigation";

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
  const [visible, setVisible] = useState(false);
  const [opacity, setOpacity] = useState(0);
  const router = useRouter();
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const navigate = useCallback(
    (url: string) => {
      clearTimers();

      // Render overlay at opacity 0, then fade in on next frames
      setVisible(true);
      setOpacity(0);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setOpacity(1);

          // After fade-in (~400ms), navigate and start fade-out
          const t1 = setTimeout(() => {
            router.replace(url, { scroll: false });

            const t2 = setTimeout(() => {
              setOpacity(0);

              const t3 = setTimeout(() => {
                setVisible(false);
              }, 450);
              timers.current.push(t3);
            }, 200);
            timers.current.push(t2);
          }, 400);
          timers.current.push(t1);
        });
      });
    },
    [router],
  );

  return (
    <LocaleTransitionContext.Provider value={{ navigate }}>
      {children}
      {visible && (
        <div
          aria-hidden
          style={{
            position: "fixed",
            inset: 0,
            background: "#07070d",
            zIndex: 45,
            opacity,
            transition: "opacity 400ms ease-in-out",
            pointerEvents: "none",
          }}
        />
      )}
    </LocaleTransitionContext.Provider>
  );
}
