import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Change this if your GitHub repo name is different
const repoName = "purva-joshi-portfolio";

export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_PAGES === "true" ? `/${repoName}/` : "/",
});
