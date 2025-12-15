export const palette = {
  bg: '#030712', // Rich dark background
  card: '#1e293b', // Slate 800
  card2: '#334155', // Slate 700
  text: '#f8fafc', // Slate 50
  sub: '#94a3b8', // Slate 400
  primary: '#6366f1', // Indigo 500
  primary600: '#4f46e5', // Indigo 600
  danger: '#ef4444', // Red 500
  border: '#1e293b', // Slate 800 (blends with card)
  success: '#22c55e',
  warning: '#f59e0b',
  info: '#3b82f6',
};

export const radius = {
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  full: 9999,
};

export const shadow = {
  card: { shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 20, shadowOffset: { width: 0, height: 10 }, elevation: 4 },
};

export const spacing = (n = 1) => 8 * n;
