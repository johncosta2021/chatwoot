import { getCrmMenu } from './crm';

export function getSidebarExtensions(content) {
  return [...getCrmMenu(content)];
}
