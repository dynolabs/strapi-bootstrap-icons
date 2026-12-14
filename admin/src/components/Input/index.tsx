import { forwardRef, useMemo, useState, type ChangeEvent } from 'react';
import { useIntl } from 'react-intl';
import { Box, Button, Field, Modal, Searchbar, TextInput } from '@strapi/design-system';
import { Cross } from '@strapi/icons';
import type { FieldValue, InputProps } from '@strapi/strapi/admin';
import 'bootstrap-icons/font/bootstrap-icons.css';

import IconGrid from '../IconGrid';
import getTrad from '../../utils/getTrad';
import { filterIcons } from '../../utils/icons';

type TProps = InputProps & FieldValue;

const Input = forwardRef<HTMLInputElement, TProps>((props, forwardedRef) => {
  const { disabled = false, error, hint, label, labelAction, name, placeholder, required, value, onChange } =
    props;

  const { formatMessage } = useIntl();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const currentValue = typeof value === 'string' ? value : '';
  const icons = useMemo(() => filterIcons(searchQuery), [searchQuery]);

  const setValue = (icon: string | null) => {
    onChange({ target: { name, value: icon, type: 'text' } } as unknown as ChangeEvent<HTMLInputElement>);
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) setSearchQuery('');
  };

  const handleSelect = (icon: string) => {
    setValue(icon);
    handleOpenChange(false);
  };

  return (
    <Field.Root name={name} id={name} error={error} hint={hint} required={required}>
      <Field.Label action={labelAction}>{label}</Field.Label>
      <Modal.Root open={isOpen} onOpenChange={handleOpenChange}>
        <TextInput
          ref={forwardedRef}
          readOnly
          disabled={disabled}
          value={currentValue}
          placeholder={
            placeholder ??
            formatMessage({ id: getTrad('form.placeholder'), defaultMessage: 'Select an icon' })
          }
          onClick={() => !disabled && handleOpenChange(true)}
          onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
            if (!disabled && (event.key === 'Enter' || event.key === ' ')) {
              event.preventDefault();
              handleOpenChange(true);
            }
          }}
          style={{ cursor: disabled ? 'not-allowed' : 'pointer' }}
          startAction={
            currentValue ? (
              <i className={`bi bi-${currentValue}`} aria-hidden style={{ fontSize: '1.6rem' }} />
            ) : undefined
          }
          endAction={
            currentValue && !disabled ? (
              <Field.Action
                label={formatMessage({ id: getTrad('form.clear'), defaultMessage: 'Clear icon' })}
                onClick={() => setValue(null)}
              >
                <Cross />
              </Field.Action>
            ) : undefined
          }
        />
        <Modal.Content>
          <Modal.Header>
            <Modal.Title>
              {formatMessage({ id: getTrad('modal.title'), defaultMessage: 'Select an icon' })}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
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
              selectable
              selected={currentValue}
              onSelect={handleSelect}
              emptyLabel={formatMessage({
                id: getTrad('search.empty'),
                defaultMessage: 'No icons match your search',
              })}
            />
          </Modal.Body>
          <Modal.Footer>
            <Modal.Close>
              <Button variant="tertiary">
                {formatMessage({ id: getTrad('modal.cancel'), defaultMessage: 'Cancel' })}
              </Button>
            </Modal.Close>
          </Modal.Footer>
        </Modal.Content>
      </Modal.Root>
      <Field.Hint />
      <Field.Error />
    </Field.Root>
  );
});

export default Input;
