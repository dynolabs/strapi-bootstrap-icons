import bootstrap from '../server/src/bootstrap';

const createStrapi = (service: Record<string, jest.Mock>) => {
  const use = jest.fn();
  const strapi: any = {
    documents: { use },
    plugin: () => ({ service: () => service }),
  };
  return { strapi, use };
};

describe('bootstrap', () => {
  it('registers a document service middleware', () => {
    const { strapi, use } = createStrapi({});
    bootstrap({ strapi });
    expect(use).toHaveBeenCalledTimes(1);
    expect(use).toHaveBeenCalledWith(expect.any(Function));
  });

  it('transforms read results for content API requests', async () => {
    const service = {
      isContentApiRequest: jest.fn().mockReturnValue(true),
      transformResult: jest.fn().mockReturnValue('transformed'),
    };
    const { strapi, use } = createStrapi(service);
    bootstrap({ strapi });
    const middleware = use.mock.calls[0][0];

    const result = await middleware({ action: 'findMany', uid: 'api::a.a' }, async () => 'raw');

    expect(result).toBe('transformed');
    expect(service.transformResult).toHaveBeenCalledWith('api::a.a', 'raw');
  });

  it('leaves results untouched outside the content API', async () => {
    const service = {
      isContentApiRequest: jest.fn().mockReturnValue(false),
      transformResult: jest.fn(),
    };
    const { strapi, use } = createStrapi(service);
    bootstrap({ strapi });
    const middleware = use.mock.calls[0][0];

    await expect(middleware({ action: 'findOne', uid: 'api::a.a' }, async () => 'raw')).resolves.toBe('raw');
    expect(service.transformResult).not.toHaveBeenCalled();
  });

  it('skips actions that do not return entries', async () => {
    const service = {
      isContentApiRequest: jest.fn().mockReturnValue(true),
      transformResult: jest.fn(),
    };
    const { strapi, use } = createStrapi(service);
    bootstrap({ strapi });
    const middleware = use.mock.calls[0][0];

    await expect(middleware({ action: 'count', uid: 'api::a.a' }, async () => 3)).resolves.toBe(3);
    expect(service.transformResult).not.toHaveBeenCalled();
  });
});
