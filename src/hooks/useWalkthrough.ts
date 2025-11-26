import { useEffect, useRef } from "react";
import introJs from "intro.js";
import "intro.js/introjs.css";

type IntroJs = any;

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

  const start = () => {
    // Always create a new instance to ensure fresh state
    introRef.current = introJs();

    if (introRef.current) {
      console.log("Starting walkthrough...");

      introRef.current.setOptions({
        steps: options.steps,
        showProgress: options.showProgress ?? true,
        showBullets: options.showBullets ?? true,
        exitOnOverlayClick: options.exitOnOverlayClick ?? false,
        exitOnEsc: options.exitOnEsc ?? true,
        nextLabel: options.nextLabel ?? "Next →",
        prevLabel: options.prevLabel ?? "← Back",
        doneLabel: options.doneLabel ?? "Done ✓",
        skipLabel: options.skipLabel ?? "Skip",
      });

      if (options.onComplete) {
        introRef.current.oncomplete(options.onComplete);
      }

      if (options.onExit) {
        introRef.current.onexit(options.onExit);
      }

      introRef.current.start();
    } else {
      console.error("Failed to initialize Intro.js");
    }
  };

  const exit = () => {
    if (introRef.current) {
      introRef.current.exit(true);
    }
  };

  const goToStep = (step: number) => {
    if (introRef.current) {
      introRef.current.goToStep(step);
    }
  };

  const nextStep = () => {
    if (introRef.current) {
      introRef.current.nextStep();
    }
  };

  const previousStep = () => {
    if (introRef.current) {
      introRef.current.previousStep();
    }
  };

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
