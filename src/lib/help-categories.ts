// Help page sections, in page order. Shared by Keystatic and the site.
export const helpCategories = [
  { value: 'getting-started', label: 'Getting started' },
  { value: 'connecting-devices', label: 'Connecting devices' },
  { value: 'aircon-control', label: 'Aircon and automations' },
  { value: 'ev-charging', label: 'EV charging' },
  { value: 'billing-and-account', label: 'Billing and account' },
] as const;

export type HelpCategory = (typeof helpCategories)[number]['value'];
