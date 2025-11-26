# Dashboard Walkthrough Feature

This document explains the Intro.js walkthrough integration for the student dashboard.

## Overview

The dashboard now includes an interactive walkthrough feature powered by Intro.js that guides users through all the major features and sections of the student dashboard.

## Features

### 🎯 Auto-Start for New Users

- The walkthrough automatically starts for first-time users
- Uses localStorage to track if a user has completed the tour
- 1-second delay ensures all elements are rendered before starting

### 🎨 Premium Styling

- Custom CSS styling that matches the futuristic dashboard aesthetic
- Glassmorphism effects with backdrop blur
- Gradient backgrounds and smooth animations
- Responsive design for mobile and desktop

### 📍 Tour Steps

The walkthrough covers the following sections:

1. **Welcome Message** - Introduction to the dashboard
2. **Usage Statistics** - Trial minutes and progress tracking
3. **Start Call** - How to begin conversations with AI avatars
4. **View Insights** - Access to analytics and performance data
5. **Emotional Journey** - Understanding emotional patterns
6. **Profile Card** - User profile and metrics
7. **Achievement Badges** - Progress and achievements
8. **Core Skills** - Communication skills analysis
9. **Weekly Engagement** - Activity tracking
10. **Overall Progress** - Long-term trends

### 🔧 Manual Tour Trigger

Users can restart the tour anytime by:

- **Desktop**: Click the help icon (?) in the top navigation bar
- **Mobile**: Open the menu and click "Dashboard Tour"

## Implementation Details

### Files Created

1. **`src/hooks/useWalkthrough.ts`**

   - Custom React hook for managing Intro.js instances
   - TypeScript interfaces for type safety
   - Configurable options for customization

2. **`src/styles/walkthrough.css`**
   - Custom styling for Intro.js tooltips
   - Premium aesthetic matching the dashboard theme
   - Responsive adjustments for mobile devices

### Integration Points

The walkthrough is integrated into `src/(dashboard)/student-dashboard.tsx`:

- **Data Attributes**: Each major section has a `data-tour` attribute for targeting
- **Help Button**: Added to both desktop and mobile navigation
- **Auto-Start Logic**: useEffect hook checks localStorage on mount
- **Manual Trigger**: `startTour()` function can be called anytime

## Usage

### For Developers

To add new steps to the walkthrough:

```typescript
const walkthrough = useWalkthrough({
  steps: [
    {
      element: '[data-tour="your-element"]',
      intro: `<div>
        <h3>Your Title</h3>
        <p>Your description</p>
      </div>`,
      position: "bottom",
    },
    // ... more steps
  ],
  // ... other options
});
```

### For Users

1. **First Visit**: The tour starts automatically after 1 second
2. **Navigation**: Use "Next" and "Back" buttons to navigate
3. **Skip**: Click "Skip Tour" to exit anytime
4. **Complete**: Click "Get Started!" on the final step
5. **Restart**: Click the help icon (?) anytime to restart

## Customization Options

The `useWalkthrough` hook accepts these options:

- `steps`: Array of walkthrough steps
- `showProgress`: Show progress bar (default: true)
- `showBullets`: Show bullet navigation (default: true)
- `exitOnOverlayClick`: Exit on overlay click (default: false)
- `exitOnEsc`: Exit on ESC key (default: true)
- `nextLabel`: Custom "Next" button text
- `prevLabel`: Custom "Previous" button text
- `doneLabel`: Custom "Done" button text
- `skipLabel`: Custom "Skip" button text
- `onComplete`: Callback when tour completes
- `onExit`: Callback when tour exits

## Styling

The walkthrough uses custom CSS with:

- **Colors**: Matches the dashboard's purple/blue gradient theme
- **Glassmorphism**: Backdrop blur and transparency
- **Animations**: Smooth transitions and pulse effects
- **Shadows**: Depth and elevation
- **Responsive**: Mobile-optimized layouts

## Dependencies

- `intro.js`: ^7.2.0 (or latest)
- `@types/intro.js`: For TypeScript support

## Browser Support

The walkthrough works on all modern browsers that support:

- CSS backdrop-filter
- ES6+ JavaScript
- localStorage API

## Future Enhancements

Potential improvements:

1. **Multi-language Support**: Translate tour content
2. **Contextual Tours**: Different tours for different user levels
3. **Video Integration**: Embed video tutorials in steps
4. **Analytics**: Track which steps users skip or complete
5. **Hints Mode**: Persistent hints for specific features

## Troubleshooting

### Tour doesn't start automatically

- Check browser console for errors
- Verify localStorage is enabled
- Clear localStorage and refresh: `localStorage.removeItem('dashboard-tour-completed')`

### Elements not highlighting

- Ensure `data-tour` attributes are present
- Check element visibility and rendering timing
- Increase the delay in the useEffect hook

### Styling issues

- Verify `walkthrough.css` is imported
- Check for CSS conflicts with existing styles
- Inspect element classes in browser DevTools

## License

This implementation uses Intro.js under the MIT License.
