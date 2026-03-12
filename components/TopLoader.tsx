"use client";

import { useEffect, useState, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function TopLoader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const prevPath = useRef(pathname + searchParams.toString());

  useEffect(() => {
    const currentPath = pathname + searchParams.toString();

    if (currentPath !== prevPath.current) {
      // Navigation completed — finish the bar
      prevPath.current = currentPath;
      setProgress(100);
      setTimeout(() => {
        setLoading(false);
        setVisible(false);
        setProgress(0);
      }, 300);
    }
  }, [pathname, searchParams]);

  // Intercept link clicks to start the loader
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      // Skip external links, hash links, and same-page links
      if (
        href.startsWith("http") ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        anchor.target === "_blank"
      ) {
        return;
      }

      const currentPath = pathname + searchParams.toString();
      // Only trigger if navigating to a different path
      if (href !== currentPath && href !== pathname) {
        startLoading();
      }
    };

    const handleSubmit = () => {
      startLoading();
    };

    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, [pathname, searchParams]);

  const startLoading = () => {
    if (timerRef.current) clearInterval(timerRef.current);

    setLoading(true);
    setVisible(true);
    setProgress(0);

    // Simulate progress: fast at first, then slow down
    let current = 0;
    timerRef.current = setInterval(() => {
      current += Math.random() * 15;
      if (current > 90) {
        current = 90;
        if (timerRef.current) clearInterval(timerRef.current);
      }
      setProgress(current);
    }, 150);
  };

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] h-[3px] pointer-events-none">
      <div
        className="h-full bg-openmed-primary transition-all ease-out"
        style={{
          width: `${progress}%`,
          transitionDuration: progress === 100 ? "200ms" : "400ms",
          boxShadow: loading ? "0 0 10px var(--openmed-primary), 0 0 5px var(--openmed-primary)" : "none",
        }}
      />
    </div>
  );
}
