-import type { StorybookConfig } from "@storybook/nextjs";
import path from "path";

const config: StorybookConfig = {
  stories: [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    // Include anche le stories dal design-system package
    "../../packages/design-system/src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
  
  addons: [
    "@storybook/addon-links",
    "@storybook/addon-essentials",
    "@storybook/addon-onboarding",
    "@storybook/addon-interactions",
    "@chromatic-com/storybook",
  ],
  
  framework: {
    name: "@storybook/nextjs",
    options: {},
  },
  
  docs: {
    autodocs: "tag",
  },
  
  staticDirs: ["../public"],
  
  // Webpack customization per supportare il monorepo
  webpackFinal: async (config) => {
    // Supporto per path aliases
    if (config.resolve) {
      config.resolve.alias = {
        ...config.resolve.alias,
        "@": path.resolve(__dirname, "../src"),
      };
    }
    
    return config;
  },
};

export default config;

