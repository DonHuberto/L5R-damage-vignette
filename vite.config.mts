import react from "@vitejs/plugin-react";
import { resolve } from "path";
import { defineConfig } from "vite";
import { viteStaticCopy } from "vite-plugin-static-copy";

export default defineConfig({
    base: "./",
    plugins: [
        react(),
        viteStaticCopy({
            targets: [
                {
                    src: "module.json",
                    dest: "",
                },
                {
                    src: "assets/icons",
                    dest: "assets",
                },
                {
                    src: "LICENSE.txt",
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
