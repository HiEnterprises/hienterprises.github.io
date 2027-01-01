import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  // Without these the site would publish as a blank page, so stop here instead
  if (!loadEnv(mode, process.cwd()).VITE_FIREBASE_API_KEY) {
    throw new Error(
      "The .env file is missing. Copy the VITE_FIREBASE_ lines from HiOSMobile's .env file.",
    );
  }

  return {
    plugins: [react()],
    base: "./",
  };
});
