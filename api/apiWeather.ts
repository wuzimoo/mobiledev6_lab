import { apiWeather } from "./init";

export interface ApiWeatherResponse {
  name: string;
  main: {
    temp: number;
    humidity: number;
  };
  weather: Array<{
    description: string;
  }>;
  wind: {
    speed: number;
  };
}

export async function getWeatherByCity(city: string): Promise<ApiWeatherResponse> {
  const response = await apiWeather.get<ApiWeatherResponse>("/weather", {
    params: {
      q: city,
      appid: "5c269062e298b2f936f83b29486795cc",
      units: "metric",
      lang: "ua",
    },
  });

  return response.data;
}
