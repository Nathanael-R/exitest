// Utility functions for portal effects

// Create ripple effect on click
export const createRipple = (event: React.MouseEvent, portalType: string) => {
  const button = event.currentTarget as HTMLElement;
  const circle = document.createElement("span");
  const diameter = Math.max(button.clientWidth, button.clientHeight);
  const radius = diameter / 2;
  
  circle.style.width = circle.style.height = `${diameter}px`;
  circle.style.left = `${event.clientX - button.getBoundingClientRect().left - radius}px`;
  circle.style.top = `${event.clientY - button.getBoundingClientRect().top - radius}px`;
  circle.classList.add("ripple");
  
  // Add portal-specific colors
  const portalColors: Record<string, string> = {
    medical: "rgba(59, 130, 246, 0.4)", // blue
    sales: "rgba(16, 185, 129, 0.4)",   // green
    coaching: "rgba(139, 92, 246, 0.4)", // purple
    adri: "rgba(245, 158, 11, 0.4)"      // amber
  };
  
  circle.style.backgroundColor = portalColors[portalType] || "rgba(59, 130, 246, 0.4)";
  
  const ripple = button.getElementsByClassName("ripple")[0];
  if (ripple) {
    ripple.remove();
  }
  
  button.appendChild(circle);
  
  // Remove ripple after animation
  setTimeout(() => {
    circle.remove();
  }, 600);
};

// Play portal sound effect
export const playPortalSound = () => {
  try {
    // In a real implementation, you would play an actual sound file
    // For now, we'll just log to console
    console.log("Playing portal activation sound...");
    
    // Example of how you would play a sound:
    // const audio = new Audio('/sounds/portal-activate.mp3');
    // audio.play();
  } catch (error) {
    console.log("Could not play portal sound", error);
  }
};
