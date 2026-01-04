
export interface MonthlyWindData {
  month: string;
  speed: number;
}

export const KOYE_FECHE_WIND_DATA: MonthlyWindData[] = [
  { month: 'January', speed: 3.26 },
  { month: 'February', speed: 3.27 },
  { month: 'March', speed: 3.12 },
  { month: 'April', speed: 2.84 },
  { month: 'May', speed: 2.74 },
  { month: 'June', speed: 2.23 },
  { month: 'July', speed: 1.95 },
  { month: 'August', speed: 1.88 },
  { month: 'September', speed: 2.16 },
  { month: 'October', speed: 3.28 },
  { month: 'November', speed: 3.60 },
  { month: 'December', speed: 3.45 },
];

export const SIT_PHYSICS = {
  AIR_DENSITY: 0.96, // rho (kg/m3) for Koye Feche altitude (~2350m)
  SEA_LEVEL_DENSITY: 1.225, // Standard sea level density
  DEFAULT_ROTOR_RADIUS: 3.6, // Updated R (meters)
  DEFAULT_TOWER_HEIGHT: 7.2, // Reference H (meters)
  WIND_SHEAR_EXPONENT: 0.14, // Terrain factor for Koye Feche
  POWER_COEFFICIENT: 0.45, // Cp (Efficiency)
};

export const THEME = {
  CANVAS_BG: '#CFDFDC', // Mint secondary
  PRIMARY_NAVY: '#02272F',
  ACCENT_ORANGE: '#F15A24',
  SECONDARY_TEAL: '#8AC4C7',
  YELLOW: '#EEBE41',
  BEIGE: '#EAE4D2',
};
