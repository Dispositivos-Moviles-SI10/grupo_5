export const colors = {
  bg: { page: '#F9FAFB', surface: '#FFFFFF', soft: '#EFF6FF', subtle: '#F3F4F6', brand: '#081223', brandCard: '#0F2A4A' },
  action: { primary: '#2563EB', positive: '#25EB9F', neutral: '#4B5563' },
  text: {
    primary: '#111827', secondary: '#4B5563', muted: '#6B7280', accent: '#2563EB',
    success: '#047857', error: '#B91C1C', onPrimary: '#FFFFFF', onPositive: '#081223',
    onBrand: '#FFFFFF', onBrandAccent: '#A5ECF5',
  },
  border: { default: '#E5E7EB', focus: '#2563EB' },
  chart: { observed: '#2563EB', expected: '#9CA3AF' },
} as const;

export const fonts = { regular: 'Inter_400Regular', medium: 'Inter_500Medium', semibold: 'Inter_600SemiBold', bold: 'Inter_700Bold' } as const;

export const typography = {
  brand:           { fontFamily: fonts.bold,     fontSize: 34, lineHeight: 40 },
  titleLarge:      { fontFamily: fonts.bold,     fontSize: 28, lineHeight: 34, letterSpacing: -0.5 },
  titleMedium:     { fontFamily: fonts.semibold, fontSize: 18, lineHeight: 24 },
  body:            { fontFamily: fonts.regular,  fontSize: 16, lineHeight: 24 },
  bodyStrong:      { fontFamily: fonts.semibold, fontSize: 16, lineHeight: 24 },
  secondary:       { fontFamily: fonts.regular,  fontSize: 14, lineHeight: 20 },
  secondaryStrong: { fontFamily: fonts.medium,   fontSize: 14, lineHeight: 20 },
  note:            { fontFamily: fonts.regular,  fontSize: 13, lineHeight: 18 },
  label:           { fontFamily: fonts.semibold, fontSize: 12, lineHeight: 16, letterSpacing: 0.48 },
  button:          { fontFamily: fonts.semibold, fontSize: 16, lineHeight: 20 },
} as const;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { sm: 8, md: 12, lg: 16, full: 999 } as const;
export const shadow = {
  soft: { shadowColor: '#111827', shadowOpacity: 0.08, shadowOffset: { width: 0, height: 4 }, shadowRadius: 16, elevation: 4 },
} as const;
