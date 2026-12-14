import type { Core } from '@strapi/strapi';

import { PLUGIN_ID } from './pluginId';

// Document actions whose result contains entries that are sent back to the client.
const TRANSFORMED_ACTIONS = new Set([
  'findOne',
  'findFirst',
  'findMany',
  'create',
  'update',
  'clone',
  'publish',
  'unpublish',
  'discardDraft',
]);

export default ({ strapi }: { strapi: Core.Strapi }) => {
  const service = strapi.plugin(PLUGIN_ID).service('service');

  strapi.documents.use(async (context, next) => {
    const result = await next();

    if (!TRANSFORMED_ACTIONS.has(context.action) || !service.isContentApiRequest()) {
      return result;
    }

    return service.transformResult(context.uid, result);
  });
};
