import { 
  faSun, 
  faMoon, 
  faWind, 
  faTint, 
  faArrowUp, 
  faArrowDown,
  faArrowLeft,
  // faSunrise não existe - use faSun ou faSunrise da versão pro
  faCloud,
  faCloudSun,
  faCloudMoon,
  faTemperatureHigh,
  faTemperatureLow
} from '@fortawesome/free-solid-svg-icons';

export const ICONS = {
  SUN: faSun,
  MOON: faMoon,
  WIND: faWind,
  HUMIDITY: faTint,
  ARROW_UP: faArrowUp,
  ARROW_DOWN: faArrowDown,
  ARROW_LEFT: faArrowLeft,
  SUNRISE: faSun, // Use faSun no lugar de faSunrise
  SUNSET: faSun, // Ou faMoon para sunset
  CLOUD: faCloud,
  CLOUD_SUN: faCloudSun,
  CLOUD_MOON: faCloudMoon,
  TEMP_HIGH: faTemperatureHigh,
  TEMP_LOW: faTemperatureLow
};