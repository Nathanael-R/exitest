/**
 * Example: How to add Intro.js walkthrough to any component
 *
 * This example shows how to integrate the walkthrough feature
 * into any React component in the application.
 */

import { useEffect } from "react";
import { useWalkthrough } from "@/hooks/useWalkthrough";
import { Button } from "@/components/ui/button";
import { HelpCircle } from "lucide-react";

export function ExampleWalkthroughComponent() {
  // Define your walkthrough steps
  const walkthrough = useWalkthrough({
    steps: [
      {
        // First step without element - general introduction
        intro: `<div style="text-align: center;">
          <h2 style="margin-bottom: 12px; font-size: 20px; font-weight: 600;">
            Welcome to the Feature! 🎉
          </h2>
          <p style="font-size: 15px; line-height: 1.6;">
            Let's take a quick tour of this amazing feature.
          </p>
        </div>`,
      },
      {
        // Step with element targeting
        element: '[data-tour="feature-1"]',
        intro: `<div>
          <h3 style="margin-bottom: 8px; font-size: 17px; font-weight: 600;">
            Feature One
          </h3>
          <p style="font-size: 14px; line-height: 1.6;">
            This is the first feature. Click here to do something amazing!
          </p>
        </div>`,
        position: "bottom",
      },
      {
        element: '[data-tour="feature-2"]',
        intro: `<div>
          <h3 style="margin-bottom: 8px; font-size: 17px; font-weight: 600;">
            Feature Two
          </h3>
          <p style="font-size: 14px; line-height: 1.6;">
            This feature helps you accomplish your goals faster.
          </p>
        </div>`,
        position: "right",
      },
      {
        // Final step
        intro: `<div style="text-align: center;">
          <h2 style="margin-bottom: 12px; font-size: 20px; font-weight: 600;">
            You're All Set! ✨
          </h2>
          <p style="font-size: 15px; line-height: 1.6;">
            Start exploring and enjoy the feature!
          </p>
        </div>`,
      },
    ],
    showProgress: true,
    showBullets: true,
    exitOnOverlayClick: false,
    exitOnEsc: true,
    nextLabel: "Next →",
    prevLabel: "← Back",
    doneLabel: "Get Started! ✓",
    skipLabel: "Skip Tour",
    onComplete: () => {
      // Save completion status
      localStorage.setItem("example-tour-completed", "true");
      console.log("Tour completed!");
    },
    onExit: () => {
      console.log("Tour exited");
    },
  });

  // Auto-start for first-time users
  useEffect(() => {
    const tourCompleted = localStorage.getItem("example-tour-completed");
    if (!tourCompleted) {
      // Delay to ensure elements are rendered
      const timer = setTimeout(() => {
        walkthrough.start();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, []);

  // Manual trigger function
  const startTour = () => {
    walkthrough.start();
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Example Component</h1>

        {/* Help button to manually trigger tour */}
        <Button
          variant="outline"
          onClick={startTour}
          className="flex items-center gap-2"
        >
          <HelpCircle className="size-4" />
          Start Tour
        </Button>
      </div>

      {/* Add data-tour attributes to elements you want to highlight */}
      <div data-tour="feature-1" className="p-4 border rounded-lg">
        <h2 className="text-xl font-semibold mb-2">Feature One</h2>
        <p>This is the first feature of the component.</p>
        <Button className="mt-2">Action Button</Button>
      </div>

      <div data-tour="feature-2" className="p-4 border rounded-lg">
        <h2 className="text-xl font-semibold mb-2">Feature Two</h2>
        <p>This is the second feature of the component.</p>
        <Button className="mt-2">Another Action</Button>
      </div>

      <div className="p-4 border rounded-lg">
        <h2 className="text-xl font-semibold mb-2">Feature Three</h2>
        <p>This feature is not part of the tour.</p>
      </div>
    </div>
  );
}

/**
 * USAGE NOTES:
 *
 * 1. Import the useWalkthrough hook
 * 2. Define your steps with element selectors and content
 * 3. Add data-tour attributes to elements you want to highlight
 * 4. Optionally auto-start the tour for first-time users
 * 5. Provide a manual trigger button for users to restart
 *
 * STEP CONFIGURATION:
 *
 * - element: CSS selector for the element to highlight (optional)
 * - intro: HTML content to display in the tooltip
 * - position: Where to position the tooltip ('top', 'bottom', 'left', 'right', 'auto')
 * - title: Optional title for the step
 *
 * CUSTOMIZATION:
 *
 * You can customize the walkthrough appearance by modifying:
 * - src/styles/walkthrough.css for global styles
 * - Inline styles in the intro HTML for step-specific styling
 *
 * BEST PRACTICES:
 *
 * - Keep step content concise and focused
 * - Use emojis to make content more engaging
 * - Test the tour on different screen sizes
 * - Ensure elements are visible before starting the tour
 * - Provide a way to restart the tour
 * - Save completion status to avoid annoying repeat users
 */
