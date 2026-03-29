import React, { useState } from "react";
import { View, Text, ActivityIndicator, Pressable, TextInput } from "react-native";
import { globalStyles } from "../styles/global";
import { WeatherService } from "../api/services/WeatherService";

export function CurrentWeather() {
  const [temperature, setTemperature] = useState<number | null>(null);
  const [humidity, setHumidity] = useState<number | null>(null);
  const [description, setDescription] = useState("");
  const [windSpeed, setWindSpeed] = useState<number | null>(null);
  const [city, setCity] = useState("Chernivtsi");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [fetchedCity, setFetchedCity] = useState("Chernivtsi");

  const weatherData = async () => {
    if (!city.trim()) return;

    setLoading(true);
    setErrorMessage("");

    try {
      const weather = await WeatherService.getWeather(city.trim());

      if (!weather) {
        setErrorMessage("Не вдалося отримати дані");
        return;
      }

      setFetchedCity(weather.city);
      setTemperature(weather.temperature);
      setHumidity(weather.humidity);
      setDescription(weather.description);
      setWindSpeed(weather.windSpeed);
    } catch (error) {
      console.error("Помилка при завантаженні даних погоди", error);
      setErrorMessage("Помилка завантаження погоди");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <ActivityIndicator size="small" color="#0000ff" style={{ margin: 20 }} />;
  }

  return (
    <View style={globalStyles.weatherWrapper}>
      <Text style={globalStyles.text}>Введіть місто</Text>

      <TextInput
        value={city}
        onChangeText={setCity}
        placeholder="Наприклад: Chernivtsi"
        style={globalStyles.input}
      />

      <Pressable style={[globalStyles.button, globalStyles.primaryButton]} onPress={weatherData}>
        <Text style={globalStyles.buttonText}>Отримати погоду</Text>
      </Pressable>

      {!!errorMessage && <Text style={globalStyles.errorText}>{errorMessage}</Text>}

      {temperature !== null && humidity !== null && windSpeed !== null && (
        <View style={[globalStyles.card, { marginTop: 12 }]}>
          <Text style={[globalStyles.text, globalStyles.weatherRow]}>Місто: {fetchedCity}</Text>
          <Text style={[globalStyles.text, globalStyles.weatherRow]}>
            Температура: {temperature}°C
          </Text>
          <Text style={[globalStyles.text, globalStyles.weatherRow]}>Вологість: {humidity}%</Text>
          <Text style={[globalStyles.text, globalStyles.weatherRow]}>Опис: {description}</Text>
          <Text style={globalStyles.text}>Швидкість вітру: {windSpeed} м/с</Text>
        </View>
      )}
    </View>
  );
}
