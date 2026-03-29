import React from "react";
import { SafeAreaView, Text } from "react-native";
import { globalStyles } from "../../styles/global";
import { CurrentWeather } from "../../customComponents/CurrentWeather";

export default function NetworkScreen() {
  return (
    <SafeAreaView style={globalStyles.container}>
      <Text style={globalStyles.titleText}>Тестування Weather API — BOLOHAN</Text>
      <CurrentWeather />
    </SafeAreaView>
  );
}
