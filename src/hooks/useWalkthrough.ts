import { useCallback, useEffect, useMemo, useRef } from "react";
import introJs from "intro.js";
import "intro.js/introjs.css";
import "@/styles/walkthrough.css";

type IntroJs = any;

// Global lock to prevent multiple walkthroughs from starting at once
let globalWalkthroughActive = false;

export interface WalkthroughStep {
  element?: string;
  intro: string;
  position?: "top" | "bottom" | "left" | "right" | "auto";
  title?: string;
}

export interface WalkthroughOptions {
  steps: WalkthroughStep[];
  showProgress?: boolean;
  showBullets?: boolean;
  exitOnOverlayClick?: boolean;
  exitOnEsc?: boolean;
  nextLabel?: string;
  prevLabel?: string;
  doneLabel?: string;
  skipLabel?: string;
  onComplete?: () => void;
  onExit?: () => void;
}

export const useWalkthrough = (options: WalkthroughOptions) => {
  const introRef = useRef<IntroJs | null>(null);
  const isInitializedRef = useRef(false);

  // Memoize the configuration to avoid recreating it on every render
  const config = useMemo(
    () => ({
      steps: options.steps,
      showProgress: options.showProgress ?? true,
      showBullets: options.showBullets ?? true,
      exitOnOverlayClick: options.exitOnOverlayClick ?? false,
      exitOnEsc: options.exitOnEsc ?? true,
      nextLabel: options.nextLabel ?? "Next →",
      prevLabel: options.prevLabel ?? "← Back",
      doneLabel: options.doneLabel ?? "Done ✓",
      skipLabel: options.skipLabel ?? "Skip",
    }),
    [
      options.steps,
      options.showProgress,
      options.showBullets,
      options.exitOnOverlayClick,
      options.exitOnEsc,
      options.nextLabel,
      options.prevLabel,
      options.doneLabel,
      options.skipLabel,
    ]
  );

  // Use useCallback to create a stable start function
  const start = useCallback(() => {
    // Prevent multiple walkthroughs from running simultaneously
    if (globalWalkthroughActive) {
      console.log("Another walkthrough is already active, skipping...");
      return;
    }

    // Exit any existing tour first
    if (introRef.current) {
      try {
        introRef.current.exit(true);
      } catch (e) {
        // Ignore errors on cleanup
      }
    }

    // Set global lock
    globalWalkthroughActive = true;

    // Always create a new instance to ensure fresh state
    introRef.current = introJs.tour();

    if (introRef.current) {
      console.log("Starting walkthrough...");

      introRef.current.setOptions(config);

      // Wrap callbacks to release the global lock
      introRef.current.oncomplete(() => {
        globalWalkthroughActive = false;
        options.onComplete?.();
      });

      introRef.current.onexit(() => {
        globalWalkthroughActive = false;
        options.onExit?.();
      });

      introRef.current.start();
      isInitializedRef.current = true;
    } else {
      globalWalkthroughActive = false;
      console.error("Failed to initialize Intro.js");
    }
  }, [config, options.onComplete, options.onExit]);

  const exit = useCallback(() => {
    if (introRef.current) {
      introRef.current.exit(true);
      isInitializedRef.current = false;
    }
  }, []);

  const goToStep = useCallback((step: number) => {
    if (introRef.current) {
      introRef.current.goToStep(step);
    }
  }, []);

  const nextStep = useCallback(() => {
    if (introRef.current) {
      introRef.current.nextStep();
    }
  }, []);

  const previousStep = useCallback(() => {
    if (introRef.current) {
      introRef.current.previousStep();
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (introRef.current) {
        try {
          introRef.current.exit(true);
        } catch (e) {
          // Ignore errors on cleanup
        }
      }
    };
  }, []);

  return {
    start,
    exit,
    goToStep,
    nextStep,
    previousStep,
  };
};
