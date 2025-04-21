import react from "@vitejs/plugin-react";
import { resolve } from "path";
import { defineConfig } from "vite";
import { viteStaticCopy } from "vite-plugin-static-copy";
import svgr from "vite-plugin-svgr";

export default defineConfig({
	base: "./",
	plugins: [
		react(),
		svgr(),
		viteStaticCopy({
			targets: [
				{
					src: "icons",
					dest: "",
				},
				{
					src: "module.json",
					dest: "",
				},
			],
		}),
	],

	build: {
		outDir: "dist",
		rollupOptions: {
			input: {
				main: resolve(__dirname, "src/main.tsx"),
			},
			output: {
				entryFileNames: "[name].bundle.js",
				chunkFileNames: "assets/[name].js",
				assetFileNames: "assets/[name].[ext]",
			},
		},
	},
});
