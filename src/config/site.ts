import type { SiteConfig } from "@/types";

/**
 * Personal links, contact delivery and resume settings.
 *
 * Leave a value empty ("") until you have the real one. The site never shows a
 * placeholder URL or a made-up email address.
 *
 * Each value can be typed here or supplied as an environment variable
 * (see .env.example).
 */
const env = import.meta.env;

export const siteConfig: SiteConfig = {
  social: {
    github: env.VITE_GITHUB_URL ?? "",
    linkedin: env.VITE_LINKEDIN_URL ?? "",
  },
  contact: {
    // The form uses the first of these that is set: endpoint, Web3Forms, mailto.
    formEndpoint: env.VITE_FORM_ENDPOINT ?? "",
    web3formsKey: env.VITE_WEB3FORMS_KEY ?? "",
    email: env.VITE_CONTACT_EMAIL ?? "",
  },
  resume: {
    // Easiest option: drop your PDF into src/assets/resume/ and rebuild.
    // Set a URL here only if the resume is hosted somewhere else.
    url: env.VITE_RESUME_URL ?? "",
    fileName: "Kanchan-Bembalge-Resume.pdf",
  },
};
