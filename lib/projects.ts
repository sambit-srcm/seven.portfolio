export type Project = {
  id: string;
  title: string;
  description: string;
  tech: readonly string[];
  github?: string;
  live?: string;
};

export const projects: readonly Project[] = [
  {
    id: "dam-platform",
    title: "DAM Platform",
    description:
      "Digital asset management for images, video, and PDFs. Uploads go straight to S3-compatible storage in resumable parts, then workers generate thumbnails and transcode video. API replicas and workers scale independently from queue depth.",
    tech: [
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "RabbitMQ",
      "Redis",
      "MinIO",
      "FFmpeg",
    ],
    github: "https://github.com/sambit-srcm/dam-platform",
  },
  {
    id: "k8s-monitoring",
    title: "Kubernetes Job Queue",
    description:
      "Queue-based job system on a local kind cluster. The API enqueues work in Redis through BullMQ, workers scale with a Horizontal Pod Autoscaler, and Prometheus plus Grafana show queue and worker metrics.",
    tech: [
      "TypeScript",
      "Kubernetes",
      "Redis",
      "BullMQ",
      "Prometheus",
      "Grafana",
    ],
    github: "https://github.com/sambit-srcm/k8s-monitoring",
  },
  {
    id: "data-processing-pipeline",
    title: "Data Processing Pipeline",
    description:
      "Concurrent Go API for submitting pipeline jobs with sources, transformations, aggregations, and exports. Callers track progress, results, and stage errors over HTTP. Local runs include Postgres, Prometheus, and Grafana.",
    tech: ["Go", "PostgreSQL", "Docker", "Prometheus", "Grafana", "OpenAPI"],
    github: "https://github.com/sambit-srcm/data-processing-pipeline",
  },
  {
    id: "circuit",
    title: "Circuit",
    description:
      "Phone reviews and launch coverage across Android and iOS. Banner copy, services, team, articles, and contact wording are managed in Contentful instead of being hardcoded in the UI.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Contentful"],
    github: "https://github.com/sambit-srcm/nextjs-CMS",
    live: "https://nextjs-cms-liart.vercel.app",
  },
  {
    id: "note-on",
    title: "Note-on",
    description:
      "Personal notes app for capturing ideas and finding them again later. Built with SvelteKit SSR, a typed JSON API shared by web and mobile, and a Capacitor bundle for the static client.",
    tech: ["SvelteKit", "Svelte 5", "TypeScript", "Vitest", "Playwright"],
    github: "https://github.com/sambit-srcm/svelte-note",
    live: "https://svelte-note.vercel.app",
  },
  {
    id: "nft-marketplace",
    title: "NFT Marketplace",
    description:
      "Marketplace and minting site for discovering, collecting, and selling digital art. Built with the Next.js App Router, TypeScript, and Tailwind CSS.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/sambit-srcm/NFT-website",
    live: "https://nft-website-self.vercel.app",
  },
  {
    id: "tubequeue",
    title: "TubeQueue",
    description:
      "Shared YouTube jukebox. Scan a QR code, search for a song, and add it to a live queue that everyone in the room can follow.",
    tech: ["Next.js", "TypeScript"],
    live: "https://yt-jukebox.vercel.app",
  },
];
