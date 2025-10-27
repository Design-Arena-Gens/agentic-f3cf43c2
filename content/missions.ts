export type Mission = {
  title: string;
  description: string;
  eyebrow?: string;
  href?: string;
  domain: 'Cislunar' | 'Planetary' | 'Heliophysics';
};

export const missions: Mission[] = [
  { title: 'Lunar Gateway', description: 'Modular outpost enabling extended lunar operations and science.', eyebrow: '2028', domain: 'Cislunar', href: '/missions#lunar-gateway' },
  { title: 'Artemis Surface Ops', description: 'Rovers, habitats, and ISRU pilots on the lunar south pole.', eyebrow: '2029', domain: 'Cislunar' },
  { title: 'Europa Probe', description: 'Tidal heating, ocean dynamics, and biosignature hunting.', eyebrow: '2032', domain: 'Planetary', href: '/missions#europa' },
  { title: 'Titan Skimmer', description: 'Aerodynamic sampling above methane seas.', eyebrow: '2034', domain: 'Planetary' },
  { title: 'Solar Sentinel', description: 'Early warning for CMEs and geomagnetic storms.', eyebrow: '2027', domain: 'Heliophysics', href: '/missions#solar-sentinel' },
  { title: 'AuroraNet', description: 'CubeSat mesh sensing upper-atmosphere energy inputs.', eyebrow: '2026', domain: 'Heliophysics' },
];
