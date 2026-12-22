/**
 * Optional assets picked up automatically at build time.
 *  - src/assets/resume/<any-name>.pdf      → "Download Resume"
 *  - src/assets/projects/<slug>.webp|jpg|png → project screenshot
 */
const resumeFiles = import.meta.glob<string>("../assets/resume/*.pdf", {
  eager: true,
  query: "?url",
  import: "default",
});

export const bundledResume: string | undefined = Object.values(resumeFiles)[0];

const screenshotFiles = import.meta.glob<string>("../assets/projects/*.{png,jpg,jpeg,webp,avif}", {
  eager: true,
  import: "default",
});

export const projectScreenshots: Record<string, string | undefined> = Object.fromEntries(
  Object.entries(screenshotFiles).map(([path, url]) => [path.replace(/^.*\/|\.[^.]+$/g, ""), url]),
);
