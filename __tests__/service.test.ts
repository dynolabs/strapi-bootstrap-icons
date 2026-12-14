import createService, { formatIcon } from '../server/src/services/service';

const models: Record<string, any> = {
  'api::page.page': {
    attributes: {
      title: { type: 'string' },
      icon: { type: 'customField', customField: 'plugin::strapi-bootstrap-icons.bootstrap-icon' },
      iconSvg: {
        type: 'customField',
        customField: 'plugin::strapi-bootstrap-icons.bootstrap-icon',
        options: { 'response-format': 'svg' },
      },
      iconClass: {
        type: 'customField',
        customField: 'plugin::strapi-bootstrap-icons.bootstrap-icon',
        options: { 'response-format': 'class' },
      },
      seo: { type: 'component', component: 'shared.seo' },
      blocks: { type: 'dynamiczone', components: ['shared.seo'] },
      parent: { type: 'relation', relation: 'manyToOne', target: 'api::page.page' },
    },
  },
  'shared.seo': {
    attributes: {
      icon: {
        type: 'customField',
        customField: 'plugin::strapi-bootstrap-icons.bootstrap-icon',
        options: { 'response-format': 'class' },
      },
    },
  },
};

const createStrapi = (ctx?: unknown): any => ({
  getModel: (uid: string) => models[uid],
  requestContext: { get: () => ctx },
});

describe('formatIcon', () => {
  it('returns a base64 data URI by default', () => {
    expect(formatIcon('alarm')).toMatch(/^data:image\/svg\+xml;base64,/);
  });

  it('returns inline svg markup without line breaks', () => {
    const svg = formatIcon('alarm', 'svg');
    expect(svg.startsWith('<svg')).toBe(true);
    expect(svg).not.toMatch(/\n/);
  });

  it('returns the icon name for the class format', () => {
    expect(formatIcon('alarm', 'class')).toBe('alarm');
  });

  it('returns the stored value for unknown or unsafe icon names', () => {
    expect(formatIcon('does-not-exist')).toBe('does-not-exist');
    expect(formatIcon('../../package')).toBe('../../package');
  });
});

describe('transformResult', () => {
  const service = createService({ strapi: createStrapi() });

  it('transforms custom fields in entries, components, dynamic zones and relations', () => {
    const result = service.transformResult('api::page.page', [
      {
        title: 'Home',
        icon: 'alarm',
        iconSvg: 'alarm',
        iconClass: 'alarm',
        seo: { icon: 'bag' },
        blocks: [{ __component: 'shared.seo', icon: 'cart' }],
        parent: { icon: 'house', iconClass: 'house' },
      },
    ]) as any[];

    expect(result[0].title).toBe('Home');
    expect(result[0].icon).toMatch(/^data:image\/svg\+xml;base64,/);
    expect(result[0].iconSvg.startsWith('<svg')).toBe(true);
    expect(result[0].iconClass).toBe('alarm');
    expect(result[0].seo.icon).toBe('bag');
    expect(result[0].blocks[0].icon).toBe('cart');
    expect(result[0].parent.icon).toMatch(/^data:image\/svg\+xml;base64,/);
    expect(result[0].parent.iconClass).toBe('house');
  });

  it('transforms the entries of publish-like results', () => {
    const result = service.transformResult('api::page.page', {
      documentId: 'abc',
      entries: [{ iconSvg: 'alarm' }],
    }) as any;

    expect(result.documentId).toBe('abc');
    expect(result.entries[0].iconSvg.startsWith('<svg')).toBe(true);
  });

  it('keeps empty values', () => {
    expect(service.transformResult('api::page.page', { icon: null })).toEqual({ icon: null });
    expect(service.transformResult('api::page.page', null)).toBeNull();
  });
});

describe('isContentApiRequest', () => {
  const routeCtx = (type?: string) => ({ state: { route: type ? { info: { type } } : undefined } });

  it.each([
    [undefined, false],
    [routeCtx('admin'), false],
    [routeCtx(), false],
    [routeCtx('content-api'), true],
    [routeCtx('api'), true],
  ])('%j → %s', (ctx, expected) => {
    expect(createService({ strapi: createStrapi(ctx) }).isContentApiRequest()).toBe(expected);
  });
});
