import { Box, Typography } from '@strapi/design-system';
import { styled } from 'styled-components';
import 'bootstrap-icons/font/bootstrap-icons.css';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(4.4rem, 1fr));
  gap: ${({ theme }) => theme.spaces[2]};
`;

const IconTile = styled.button<{ $selected?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 1;
  font-size: 2.4rem;
  border-radius: ${({ theme }) => theme.borderRadius};
  border: 1px solid
    ${({ theme, $selected }) => ($selected ? theme.colors.primary600 : theme.colors.neutral200)};
  background: ${({ theme, $selected }) =>
    $selected ? theme.colors.primary100 : theme.colors.neutral0};
  color: ${({ theme }) => theme.colors.neutral800};
  cursor: ${({ onClick }) => (onClick ? 'pointer' : 'default')};

  &:hover,
  &:focus-visible {
    border-color: ${({ theme }) => theme.colors.primary600};
    color: ${({ theme }) => theme.colors.primary600};
  }
`;

type IconGridProps = {
  icons: string[];
  selected?: string;
  emptyLabel: string;
  onSelect?: (icon: string) => void;
  /** Accessible name for a tile; defaults to the icon name */
  selectLabel?: (icon: string) => string;
  /** Set when tiles toggle a selection (picker); leave out for plain actions */
  selectable?: boolean;
};

const IconGrid = ({
  icons,
  selected,
  emptyLabel,
  onSelect,
  selectLabel,
  selectable = false,
}: IconGridProps) => {
  if (icons.length === 0) {
    return (
      <Box padding={6}>
        <Typography textColor="neutral600">{emptyLabel}</Typography>
      </Box>
    );
  }

  return (
    <Grid>
      {icons.map((icon) => (
        <IconTile
          key={icon}
          type="button"
          title={icon}
          aria-label={selectLabel ? selectLabel(icon) : icon}
          aria-pressed={onSelect && selectable ? icon === selected : undefined}
          $selected={icon === selected}
          onClick={onSelect ? () => onSelect(icon) : undefined}
        >
          <i className={`bi bi-${icon}`} aria-hidden />
        </IconTile>
      ))}
    </Grid>
  );
};

export default IconGrid;
