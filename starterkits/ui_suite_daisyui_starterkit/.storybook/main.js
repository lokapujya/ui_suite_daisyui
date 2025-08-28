import { join } from 'node:path' // 1. Add dependencies.
import { cwd } from 'node:process'

/** @type { import('@storybook/html-vite').StorybookConfig } */
const config = {
  "stories": [
    "../stories/**/*.mdx",
    "../components/**/*.component.yml",
    "../../../components/**/*.component.yml",
    "../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  addons: [
    {
      name: '@christianwiedemann/storybook-addon-sdc', // 3. Configure addon.
      options: {
        sdcStorybookOptions: {
          twigLib: 'twing',
          namespace: 'ui_suite_daisyui_starterkit',
          namespaces: {
            'ui_suite_daisyui': join(cwd(), '../../')
          }
        },
        vitePluginTwingDrupalOptions: {
          namespaces: {
            ui_suite_daisyui: join(cwd(), '../../components'),
            ui_suite_daisyui_starterkit: [join(cwd(), './components')],
          },
          hooks: join(cwd(), '.storybook/twing-hooks.js'),
        },
        jsonSchemaFakerOptions: {}, // json-schema-faker options.
      },
    },
  ],
  core: {
    builder: {
      name: '@storybook/builder-vite',
      options: {
        viteConfigPath: './vite.config.js',
      },
    },
  },
  framework: {
    name: "@storybook/html-vite",
    options: {}
  }
};
export default config;
