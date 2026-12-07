import { defineConfig, loadEnv } from "vite"
import type { Plugin } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

/*
 * Cloudflare Web Analytics ships only in a production build. The token is
 * public once inlined, but a dev server and a clone with no token must never
 * send page views.
 */
function cloudflareWebAnalytics(token: string | undefined): Plugin {
  return {
    name: "cloudflare-web-analytics",
    transformIndexHtml(html) {
      if (!token) return html
      const beacon =
        '<script defer src="https://static.cloudflareinsights.com/beacon.min.js"' +
        ` data-cf-beacon='${JSON.stringify({ token })}'></script>`
      return html.replace("</head>", `    ${beacon}\n  </head>`)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), "")

  return {
    assetsInclude: ["**/*.glb", "**/*.gltf"],
    plugins: [
      tailwindcss(),
      react({
        babel: {
          plugins: [["babel-plugin-react-compiler"]],
        },
      }),
      ...(command === "build"
        ? [cloudflareWebAnalytics(env.VITE_CF_ANALYTICS_TOKEN)]
        : []),
    ],
    build: {
      rollupOptions: {
        output: {
          /*
           * The 3D stack and the scroll library are long-lived and only
           * reachable from lazy routes, so keeping them in named chunks stops a
           * copy from riding in the entry whenever an eager import touches them.
           */
          /*
           * Match by resolved path, not by package name: naming a package
           * forces its entry into the graph and defeats tree-shaking, which is
           * what made this chunk pull in all of drei instead of the parts the
           * page imports.
           */
          manualChunks(id) {
            if (!id.includes("node_modules")) return
            if (
              id.includes("/three/") ||
              id.includes("three-stdlib") ||
              id.includes("@react-three")
            ) {
              return "three"
            }
            if (id.includes("/gsap/")) return "gsap"
          },
        },
      },
    },
  }
})
