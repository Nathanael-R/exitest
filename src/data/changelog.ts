export interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  changes: string[];
  type: "major" | "minor" | "patch";
}

export const changelogData: ChangelogEntry[] = [
  {
    version: "1.2.0",
    date: "2025-11-26",
    title: "Dashboard Walkthrough & UI Polish",
    type: "minor",
    changes: [
      "Added interactive dashboard walkthrough for new users",
      "Redesigned walkthrough dialog with premium glassmorphism aesthetics",
      "Moved walkthrough trigger to Account settings",
      "Fixed walkthrough restart functionality",
      "Improved mobile responsiveness for dashboard elements",
    ],
  },
  {
    version: "1.1.5",
    date: "2025-11-25",
    title: "Call Limits & Timezone Fixes",
    type: "patch",
    changes: [
      "Fixed call limit display for new users",
      "Resolved timezone conversion issues in sessions table",
      "Improved emotional data type safety",
    ],
  },
  {
    version: "1.1.0",
    date: "2025-11-22",
    title: "Visual Overhaul",
    type: "minor",
    changes: [
      "Redesigned Final Appeal section",
      "Updated 'Improve English' section aesthetics",
      "Fixed translation issues across the platform",
      "Enhanced authentication pages with split layout and animations",
    ],
  },
];
