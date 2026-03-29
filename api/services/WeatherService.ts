import { getWeatherByCity, type ApiWeatherResponse } from "../apiWeather";

export interface FormattedWeather {
  city: string;
  temperature: number;
  humidity: number;
  description: string;
  windSpeed: number;
}

export class WeatherService {
  static async getWeather(city: string): Promise<FormattedWeather | null> {
    const cityName = city.trim();

    if (!cityName) {
      return null;
    }

    try {
      const rawWeather: ApiWeatherResponse = await getWeatherByCity(cityName);

      if (!rawWeather?.main || !rawWeather?.wind || !rawWeather?.weather?.[0]) {
        return null;
      }

      return {
        city: rawWeather.name,
        temperature: rawWeather.main.temp,
        humidity: rawWeather.main.humidity,
        description: rawWeather.weather[0].description,
        windSpeed: rawWeather.wind.speed,
      };
    } catch (error) {
      console.error("WeatherService error", error);
      return null;
    }
  }
}
