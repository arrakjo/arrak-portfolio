// Content for the "Selected work" section on the home page.
// Links go to Pipedrive's public help-centre article for each feature.
// Highlights with `media` render as case-study rows; the rest as cards.

export type HighlightMedia = {
  src: string;
  width: number;
  height: number;
  alt: string;
  // Height to keep from the top of the image, in source pixels. Trims
  // anything at the bottom edge (e.g. a browser status bar in a recording).
  cropHeight?: number;
};

export type Highlight = {
  tag: string;
  role: string;
  title: string;
  summary: string;
  link: { href: string; label: string };
  media?: HighlightMedia;
};

export type SideProject = {
  tag: string;
  years: string;
  role: string;
  title: string;
  summary: string;
  stat: { value: string; label: string };
};

export const highlights: Highlight[] = [
  {
    tag: "Projects",
    role: "Feature lead",
    title: "Gantt timeline for Projects",
    summary:
      "Took a new timeline view from a fake door test to release for all users in about two months. Evaluated third-party libraries, chose a custom build, and kept it fast at scale. Then turned it into a shared component that powers a multi-project view.",
    link: {
      href: "https://support.pipedrive.com/en/article/projects-tasks-and-subtasks#use-the-gantt-view-for-timeline-planning",
      label: "Gantt view",
    },
    media: {
      src: "https://eu-central-1.graphassets.com/AvcERQJfuQROEUI5hY2lcz/cmx3sorhf9kvo07unxcxkb8ku",
      width: 900,
      height: 305,
      alt: "Gantt view in Pipedrive Projects: a task bar is dragged to a new length while a tooltip shows its updated dates.",
    },
  },
  {
    tag: "Deals",
    role: "Project lead, frontend owner",
    title: "Pipeline board rebuild",
    summary:
      "Owned the frontend of the core deals view and led the project that made the board customizable. Merged two board implementations into one, made large boards fast and modern, and mentored a junior engineer through the project.",
    link: {
      href: "https://support.pipedrive.com/en/article/pipeline-view",
      label: "Pipeline view",
    },
    media: {
      src: "https://eu-central-1.graphassets.com/AvcERQJfuQROEUI5hY2lcz/cmx3sorkk9j5r07ur2qbszpp6",
      width: 900,
      height: 512,
      cropHeight: 488,
      alt: "Pipedrive pipeline board: a deal card is dragged from the Qualified stage to First call.",
    },
  },
  {
    tag: "Leads & Deals",
    role: "Front and back end",
    title: "Lead Source",
    summary:
      "Added source tracking to leads and deals across many services, so teams can see where every lead and deal came from.",
    link: {
      href: "https://support.pipedrive.com/en/article/lead-source-deals",
      label: "Lead source",
    },
  },
  {
    tag: "Deals & Contacts",
    role: "Implementation lead",
    title: "Note limits",
    summary:
      "Added note limits to every note editor, with server-side validation. Wrote a shared library so the limit logic and translations live in one place.",
    link: {
      href: "https://support.pipedrive.com/en/article/how-can-i-add-notes-to-a-deal-or-contact",
      label: "Notes",
    },
  },
];

export const sideProject: SideProject = {
  tag: "Side project",
  years: "2025 – present",
  role: "Solo, full stack",
  title: "Community platform for a live streamer",
  summary:
    "Started as a hobby gallery of community art, now used daily for more, such as schedule and Discord integrations. Next.js and PostgreSQL, with a Discord bot that sends uploaded media to a CDN.",
  stat: { value: "~1400", label: "monthly visitors" },
};
