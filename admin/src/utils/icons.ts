import iconMap from 'bootstrap-icons/font/bootstrap-icons.json';

export const iconNames = Object.keys(iconMap);

export const filterIcons = (query: string) => {
  const normalized = query.trim().toLowerCase();
  return normalized ? iconNames.filter((name) => name.includes(normalized)) : iconNames;
};
