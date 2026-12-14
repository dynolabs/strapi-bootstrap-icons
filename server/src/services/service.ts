import type { Core, UID } from '@strapi/strapi';
import fs from 'node:fs';

import { CUSTOM_FIELD_UID } from '../pluginId';

export type ResponseFormat = 'base64' | 'svg' | 'class';

type Entry = Record<string, unknown>;

// Guards against cyclic relations in deeply populated results
const MAX_DEPTH = 20;

// Bootstrap icon names only contain lowercase letters, digits and dashes
const ICON_NAME = /^[a-z0-9-]+$/;

const isObject = (value: unknown): value is Entry =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const getIconSvg = (icon: string): string | null => {
  if (!ICON_NAME.test(icon)) return null;

  try {
    return fs.readFileSync(require.resolve(`bootstrap-icons/icons/${icon}.svg`), 'utf8');
  } catch {
    return null;
  }
};

export const formatIcon = (icon: string, format: ResponseFormat = 'base64'): string => {
  if (format === 'class') return icon;

  const svg = getIconSvg(icon);
  if (!svg) return icon;

  if (format === 'svg') return svg.replace(/(\r\n|\n|\r)/gm, '');

  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
};

export default ({ strapi }: { strapi: Core.Strapi }) => {
  const transformEntry = (uid: string, entry: unknown, depth = 0): unknown => {
    if (depth > MAX_DEPTH) return entry;

    if (Array.isArray(entry)) {
      return entry.map((item) => transformEntry(uid, item, depth));
    }

    if (!isObject(entry)) return entry;

    const model = strapi.getModel(uid as UID.Schema);
    if (!model) return entry;

    for (const [key, attribute] of Object.entries(model.attributes) as [string, any][]) {
      const value = entry[key];
      if (value === undefined || value === null) continue;

      if (attribute.customField === CUSTOM_FIELD_UID) {
        if (typeof value === 'string' && value !== '') {
          entry[key] = formatIcon(value, attribute.options?.['response-format']);
        }
      } else if (attribute.type === 'component') {
        entry[key] = transformEntry(attribute.component, value, depth + 1);
      } else if (attribute.type === 'dynamiczone' && Array.isArray(value)) {
        entry[key] = value.map((item) =>
          isObject(item) && typeof item.__component === 'string'
            ? transformEntry(item.__component, item, depth + 1)
            : item
        );
      } else if (attribute.type === 'relation' && attribute.target) {
        entry[key] = transformEntry(attribute.target, value, depth + 1);
      }
    }

    return entry;
  };

  return {
    formatIcon,

    /**
     * Icons are stored as names (e.g. `alarm`). They are only converted to the
     * configured response format for public API requests (REST, GraphQL and
     * custom routes), so the admin panel and server-side code (no request, e.g.
     * cron jobs and scripts) keep working with the stored name.
     */
    isContentApiRequest(): boolean {
      const ctx = strapi.requestContext.get();
      if (!ctx) return false;

      const routeType = ctx.state?.route?.info?.type;
      return routeType !== undefined && routeType !== 'admin';
    },

    transformResult(uid: string, result: unknown): unknown {
      // publish/unpublish/discardDraft return { documentId, entries }
      if (isObject(result) && Array.isArray(result.entries)) {
        result.entries = transformEntry(uid, result.entries) as unknown[];
        return result;
      }

      return transformEntry(uid, result);
    },
  };
};
