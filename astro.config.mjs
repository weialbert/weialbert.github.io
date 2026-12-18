// @ts-check

import mdx from "@astrojs/mdx";
import { unified } from "@astrojs/markdown-remark";
import sitemap from "@astrojs/sitemap";
import yaml from "@rollup/plugin-yaml";
import { defineConfig } from "astro/config";
import remarkGithubAlerts from "remark-github-alerts";

// https://astro.build/config
export default defineConfig({
	site: "https://weialbert.github.io",
	build: { inlineStylesheets: "always" },
	integrations: [mdx(), sitemap()],
	vite: {
		plugins: [yaml()],
	},
	markdown: {
		shikiConfig: {
			theme: "github-dark",
		},
		processor: unified({ remarkPlugins: [remarkGithubAlerts] }),
	},
});
