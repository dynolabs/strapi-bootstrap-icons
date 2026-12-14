import { PLUGIN_ID } from './pluginId';
import Initializer from './components/Initializer';
import PluginIcon from './components/PluginIcon';
import ThumbIcon from './components/ThumbIcon';
import getTrad from './utils/getTrad';
import { prefixPluginTranslations } from './utils/prefixPluginTranslations';

const responseFormatOption = (key: 'base64' | 'svg' | 'class', defaultMessage: string) => ({
  key,
  value: key,
  metadatas: {
    intlLabel: {
      id: getTrad(`form.field.responseFormat.${key}`),
      defaultMessage,
    },
  },
});

export default {
  register(app: any) {
    app.customFields.register({
      name: 'bootstrap-icon',
      pluginId: PLUGIN_ID,
      type: 'string',
      intlLabel: {
        id: getTrad('form.label'),
        defaultMessage: 'Bootstrap Icon',
      },
      intlDescription: {
        id: getTrad('form.description'),
        defaultMessage: 'Use Official Bootstrap Icons',
      },
      icon: PluginIcon,
      components: {
        Input: async () =>
          import(/* webpackChunkName: "input-bootstrap-icon" */ './components/Input'),
      },
      options: {
        base: [
          {
            intlLabel: {
              id: getTrad('form.field.responseFormat'),
              defaultMessage: 'Response format',
            },
            description: {
              id: getTrad('form.field.responseFormat.description'),
              defaultMessage: 'Field value format in the API response',
            },
            name: 'options.response-format',
            type: 'select',
            defaultValue: 'base64',
            options: [
              responseFormatOption('base64', 'Base64'),
              responseFormatOption('svg', 'SVG'),
              responseFormatOption('class', 'CSS Class'),
            ],
          },
        ],
        advanced: [
          {
            sectionTitle: {
              id: 'global.settings',
              defaultMessage: 'Settings',
            },
            items: [
              {
                name: 'required',
                type: 'checkbox',
                intlLabel: {
                  id: getTrad('form.attribute.item.required'),
                  defaultMessage: 'Required field',
                },
                description: {
                  id: getTrad('form.attribute.item.required.description'),
                  defaultMessage: "You won't be able to create an entry if this field is empty",
                },
              },
            ],
          },
        ],
      },
    });

    app.addMenuLink({
      to: `plugins/${PLUGIN_ID}`,
      icon: ThumbIcon,
      intlLabel: {
        id: getTrad('plugin.name'),
        defaultMessage: 'Bootstrap Icons',
      },
      Component: () => import('./pages/App'),
      permissions: [],
    });

    app.registerPlugin({
      id: PLUGIN_ID,
      initializer: Initializer,
      isReady: false,
      name: PLUGIN_ID,
    });
  },

  async registerTrads(app: any) {
    const { locales } = app;

    return Promise.all(
      (locales as string[]).map((locale) =>
        import(`./translations/${locale}.json`)
          .then(({ default: data }) => ({
            data: prefixPluginTranslations(data, PLUGIN_ID),
            locale,
          }))
          .catch(() => ({ data: {}, locale }))
      )
    );
  },
};
