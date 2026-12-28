export type ChangelogEntry = {
  version: string;
  /** Exact release instant, with the Central Time offset for that date. */
  releasedAt: string;
  changes: readonly string[];
};

// Source of truth for the app version. README "Current version" and
// package.json "version" must match APP_VERSION. lib/changelog.test.ts checks that.
export const changelog: readonly ChangelogEntry[] = [
  {
    version: "0.9.5",
    releasedAt: "2026-12-27T22:01:42-06:00",
    changes: [
      "Bin photos show in full on the home grid and in the bin screen.",
    ],
  },
  {
    version: "0.9.4",
    releasedAt: "2026-12-27T21:46:00-06:00",
    changes: [
      "On iPhone and iPad, Photo lets you take a picture or choose one already on the phone.",
    ],
  },
  {
    version: "0.9.3",
    releasedAt: "2026-12-27T21:24:02-06:00",
    changes: [
      "Update can rebuild Stuff after you upload Stuff-Update.zip.",
    ],
  },
  {
    version: "0.9.2",
    releasedAt: "2026-12-27T21:02:12-06:00",
    changes: [
      "Long item names wrap so the whole name is visible.",
    ],
  },
  {
    version: "0.9.1",
    releasedAt: "2026-12-27T20:45:18-06:00",
    changes: [
      "The Linux setup starts Stuff after install so the page opens.",
    ],
  },
  {
    version: "0.9.0",
    releasedAt: "2026-10-17T17:23:26-05:00",
    changes: [
      "You can upload a Stuff update file in the app.",
      "Your bins and photos stay.",
    ],
  },
  {
    version: "0.8.0",
    releasedAt: "2026-10-17T17:00:29-05:00",
    changes: [
      "Added a Linux setup file that installs Stuff and starts it on this computer.",
      "Running the setup again keeps your existing bins and photos.",
    ],
  },
  {
    version: "0.7.0",
    releasedAt: "2026-09-21T22:51:00-05:00",
    changes: [
      "Added a version number next to the Stuff logo.",
      "Tap the version to open this changelog.",
      "Each update is stamped with the exact Central Time.",
    ],
  },
  {
    version: "0.6.0",
    releasedAt: "2026-09-21T22:40:05-05:00",
    changes: [
      "The keyboard stays open after you tap Add.",
      "The cursor stays in the empty item field so the next item can be typed right away.",
    ],
  },
  {
    version: "0.5.0",
    releasedAt: "2026-09-21T22:23:02-05:00",
    changes: [
      "Bin cards flip between the bin number and the photo.",
      "Back up the inventory to a zip file and restore it.",
    ],
  },
  {
    version: "0.4.0",
    releasedAt: "2026-09-21T22:21:17-05:00",
    changes: ["The add-item field stays visible above the iPhone keyboard."],
  },
  {
    version: "0.3.0",
    releasedAt: "2026-09-21T17:14:50-05:00",
    changes: ["Bin numbers can be edited, and a number already in use is rejected."],
  },
  {
    version: "0.2.0",
    releasedAt: "2026-09-21T17:12:36-05:00",
    changes: ["Added the retro Stuff logo."],
  },
  {
    version: "0.1.0",
    releasedAt: "2026-09-21T15:08:27-05:00",
    changes: [
      "First version of Stuff: bins, notes, photos, and items.",
      "Search bin numbers, notes, and item names.",
    ],
  },
];

export const APP_VERSION = changelog[0].version;

const centralStamp = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Chicago",
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
  timeZoneName: "short",
});

export function formatCentralStamp(iso: string): string {
  return centralStamp.format(new Date(iso));
}
