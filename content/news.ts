export type NewsItem = {
  title: string;
  description: string;
  eyebrow?: string;
  href?: string;
};

export const news: NewsItem[] = [
  { title: 'Astra IX Launch Confirmed', description: 'Heavy-lift vehicle targets Q4 window from LC-39.', eyebrow: 'Launch', href: '/news#astra-ix' },
  { title: 'Stage Reuse Milestone', description: 'First stage returns to downrange platform for the third time.', eyebrow: 'Reusability' },
  { title: 'Cryogenic Turbine', description: '7% efficiency gain validated in hot-fire.', eyebrow: 'Propulsion' },
  { title: 'Onboard AI Nav', description: 'Star tracker fused with IMU for cm-level nav.', eyebrow: 'GNC' },
];
