export const CITIES = [
  { id: 1, name: 'Dallol', country: 'Etiópia', countryCode: 'ET' },
  { id: 2, name: 'Fairbanks', country: 'Estados Unidos', countryCode: 'EUA' },
  { id: 3, name: 'Londres', country: 'Reino Unido', countryCode: 'GB' },
  { id: 4, name: 'Recife', country: 'Brasil', countryCode: 'BR' },
  { id: 5, name: 'Vancouver', country: 'Canadá', countryCode: 'CA' },
  { id: 6, name: 'Yakutsk', country: 'Rússia', countryCode: 'RU' }
]

export const CITY_TEMPERATURES = {
  1: { min: 35, max: 46, characteristic: 'Extremamente Quente' },
  2: { min: -30, max: 20, characteristic: 'Extremamente Frio' },
  3: { min: 2, max: 23, characteristic: 'Nublado' },
  4: { min: 22, max: 30, characteristic: 'Ensolarado' },
  5: { min: 3, max: 22, characteristic: 'Chuvoso' },
  6: { min: -40, max: 10, characteristic: 'Extremamente Frio' }
}

export const WEATHER_CONDITIONS = {
  'Ensolarado': { icon: '☀️', color: '#F59E0B', description: 'Céu limpo e ensolarado' },
  'Parcialmente Nublado': { icon: '⛅', color: '#93C5FD', description: 'Nuvens dispersas' },
  'Nublado': { icon: '☁️', color: '#9CA3AF', description: 'Totalmente nublado' },
  'Chuvoso': { icon: '🌧️', color: '#60A5FA', description: 'Chuva moderada' },
  'Tempestuoso': { icon: '⛈️', color: '#7C3AED', description: 'Tempestade com raios' },
  'Nevando': { icon: '❄️', color: '#E0E7FF', description: 'Neve leve' },
  'Ventania': { icon: '💨', color: '#A7F3D0', description: 'Ventos fortes' },
  'Extremamente Frio': { icon: '🥶', color: '#00B4D8', description: 'Temperaturas extremamente baixas' },
  'Extremamente Quente': { icon: '🥵', color: '#FF6B35', description: 'Temperaturas extremamente altas' }
}