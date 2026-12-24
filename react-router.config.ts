import type { Config } from "@react-router/dev/config";

export default {
  appDirectory: "src", // Points Framework Mode to your existing src/ folder
  ssr: false,          // Set to true if you want server-side rendering
} satisfies Config;