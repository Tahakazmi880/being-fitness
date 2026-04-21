"use client";

import {
  ChakraProvider,
  createSystem,
  defaultConfig,
  defineConfig,
} from "@chakra-ui/react";
import type { ReactNode } from "react";

const customConfig = defineConfig({
  globalCss: {
    body: {
      bg: "#0d3c95",
      color: "#f6f8fd",
      fontFamily: "body",
    },
    "*": {
      boxSizing: "border-box",
    },
    html: {
      scrollBehavior: "smooth",
    },
  },
  theme: {
    tokens: {
      colors: {
        brand: {
          50: { value: "#eef5ff" },
          100: { value: "#d7e6ff" },
          200: { value: "#aecdff" },
          300: { value: "#79aeff" },
          400: { value: "#4d89f5" },
          500: { value: "#2f61bf" },
          600: { value: "#1249aa" },
          700: { value: "#0d3787" },
          800: { value: "#102755" },
          900: { value: "#0b1834" },
        },
        accent: {
          400: { value: "#e8ff30" },
          500: { value: "#d7f01f" },
        },
        danger: {
          400: { value: "#ef4444" },
          500: { value: "#dc2626" },
        },
      },
      fonts: {
        heading: { value: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif' },
        body: { value: '"Trebuchet MS", "Segoe UI", sans-serif' },
      },
      radii: {
        xl2: { value: "28px" },
      },
      shadows: {
        panel: { value: "0 22px 60px rgba(15, 23, 42, 0.16)" },
        soft: { value: "0 14px 28px rgba(7, 16, 33, 0.18)" },
      },
    },
  },
});

const system = createSystem(defaultConfig, customConfig);

export function Provider({ children }: { children: ReactNode }) {
  return <ChakraProvider value={system}>{children}</ChakraProvider>;
}
