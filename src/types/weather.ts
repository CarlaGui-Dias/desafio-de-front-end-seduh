export interface City {
  id: number
  name: string
  country: string
  latitude: number
  longitude: number
}

export interface WeatherData {
  city: string
  temperature: number
  feelsLike: number
  humidity: number
  windSpeed: number
  pressure: number
  condition: string
  icon: string
  description: string
  sunrise: string
  sunset: string
  visibility: number
  uvIndex: number
}

export interface ForecastDay {
  date: string
  day: string
  maxTemp: number
  minTemp: number
  condition: string
  icon: string
}

export interface HourlyForecast {
  time: string
  temp: number
  condition: string
  icon: string
  precipitation: number
}