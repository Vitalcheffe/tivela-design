import type { Preview } from "@storybook/react-vite";
import "../styles/globals.css";
import { ThemeProvider, TIVELA_THEMES, type TivelaTheme } from "../src/themes/theme-provider";

const preview: Preview = {
  decorators: [
    (Story, context) => {
      const theme = (context.globals.theme as TivelaTheme | undefined) ?? "vitrine";
      return (
        <ThemeProvider theme={theme}>
          <Story />
        </ThemeProvider>
      );
    },
  ],
  globalTypes: {
    theme: {
      description: "Thème de la famille Tivela",
      toolbar: {
        icon: "mirror",
        items: TIVELA_THEMES.map((theme) => ({
          value: theme,
          title: theme === "vitrine" ? "Vitrine (défaut)" : theme.toUpperCase(),
        })),
      },
    },
  },
  parameters: {
    backgrounds: {
      default: "Papier",
      values: [
        { name: "Papier", value: "#FBF8F3" },
        { name: "Blanc", value: "#FFFFFF" },
      ],
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
