import type { Core } from '@strapi/strapi';

import { PLUGIN_ID } from './pluginId';

export default ({ strapi }: { strapi: Core.Strapi }) => {
  strapi.customFields.register({
    name: 'bootstrap-icon',
    plugin: PLUGIN_ID,
    type: 'string',
  });
};
