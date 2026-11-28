import remarkGfm from "remark-gfm";
import remarkBreaks from "./remark-breaks.js";
import { defineMDSveXConfig as defineConfig } from "mdsvex"

const config = defineConfig({
  extensions: [".svelte.md", ".md", ".svx"],

  smartypants: {
    dashes: "oldschool",
  },

  remarkPlugins: [remarkGfm, remarkBreaks],
  rehypePlugins: [],
})

export default config