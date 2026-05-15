export const Colors = {
  // Primary palette — AgroScan Orange
  orange500:    '#F97316',
  orange600:    '#EA580C',
  orange100:    '#FED7AA',
  orange50:     '#FFF7ED',

  // Neutrals
  gray900:      '#111827',
  gray800:      '#1F2937',
  gray700:      '#374151',
  gray600:      '#4B5563',
  gray500:      '#6B7280',
  gray400:      '#9CA3AF',
  gray300:      '#D1D5DB',
  gray200:      '#E5E7EB',
  gray100:      '#F3F4F6',
  gray50:       '#FAFAFA',
  white:        '#FFFFFF',

  // Semantic
  green500:     '#22C55E',
  green100:     '#DCFCE7',
  red500:       '#EF4444',
  red100:       '#FEE2E2',
  blue500:      '#3B82F6',
  blue100:      '#DBEAFE',
  yellow500:    '#EAB308',
  yellow100:    '#FEF9C3',

  // Aliases for backward compat
  primary:      '#F97316',
  primaryDark:  '#EA580C',
  primaryLight: '#FED7AA',
  primaryPale:  '#FFF7ED',
  black:        '#111827',
  success:      '#22C55E',
  successLight: '#DCFCE7',
  warning:      '#EAB308',
  warningLight: '#FEF9C3',
  error:        '#EF4444',
  errorLight:   '#FEE2E2',
  background:   '#FFFFFF',
  surfaceCard:  '#FFF7ED',
  surfaceGray:  '#F9FAFB',
} as const;

export type ColorKey = keyof typeof Colors;
