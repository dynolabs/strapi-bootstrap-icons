import { useMemo, useState, type ChangeEvent } from 'react';
import { useIntl } from 'react-intl';
import { Box, Searchbar } from '@strapi/design-system';
import { Layouts, Page, useClipboard, useNotification } from '@strapi/strapi/admin';

import IconGrid from '../../components/IconGrid';
import getTrad from '../../utils/getTrad';
import { filterIcons, iconNames } from '../../utils/icons';

const HomePage = () => {
  const { formatMessage } = useIntl();
  const [searchQuery, setSearchQuery] = useState('');
  const { copy } = useClipboard();
  const { toggleNotification } = useNotification();

  const handleCopy = async (icon: string) => {
    const copied = await copy(icon);
    toggleNotification(
      copied
        ? {
            type: 'success',
            message: formatMessage(
              { id: getTrad('notification.copied'), defaultMessage: 'Copied "{icon}" to the clipboard' },
              { icon }
            ),
          }
        : {
            type: 'warning',
            message: formatMessage(
              { id: getTrad('notification.copyFailed'), defaultMessage: 'Could not copy "{icon}"' },
              { icon }
            ),
          }
    );
  };

  const icons = useMemo(() => filterIcons(searchQuery), [searchQuery]);

  const title = formatMessage({ id: getTrad('plugin.name'), defaultMessage: 'Bootstrap Icons' });

  return (
    <Page.Main>
      <Page.Title>{title}</Page.Title>
      <Layouts.Header
        title={title}
        subtitle={formatMessage(
          { id: getTrad('total.icons'), defaultMessage: 'Total {total} icons' },
          { total: iconNames.length }
        )}
      />
      <Layouts.Content>
        <Box background="neutral0" hasRadius shadow="filterShadow" padding={6}>
          <Box paddingBottom={4}>
            <Searchbar
              name="bootstrap-icon-search"
              value={searchQuery}
              onChange={(event: ChangeEvent<HTMLInputElement>) => setSearchQuery(event.target.value)}
              onClear={() => setSearchQuery('')}
              clearLabel={formatMessage({ id: getTrad('search.clear'), defaultMessage: 'Clear search' })}
              placeholder={formatMessage({
                id: getTrad('search.placeholder'),
                defaultMessage: 'Search icons',
              })}
            >
              {formatMessage({ id: getTrad('search.placeholder'), defaultMessage: 'Search icons' })}
            </Searchbar>
          </Box>
          <IconGrid
            icons={icons}
            onSelect={handleCopy}
            selectLabel={(icon) =>
              formatMessage(
                { id: getTrad('icon.copy'), defaultMessage: 'Copy "{icon}"' },
                { icon }
              )
            }
            emptyLabel={formatMessage({
              id: getTrad('search.empty'),
              defaultMessage: 'No icons match your search',
            })}
          />
        </Box>
      </Layouts.Content>
    </Page.Main>
  );
};

export default HomePage;
