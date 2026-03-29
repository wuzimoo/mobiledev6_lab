import React from "react";
import { SafeAreaView, Text } from "react-native";
import { globalStyles } from "../../styles/global";

export default function HomeScreen() {
  return (
    <SafeAreaView style={globalStyles.container}>
      <Text style={globalStyles.titleText}>Головна сторінка — BOLOHAN</Text>
      <Text style={globalStyles.text}>Лабораторна робота виконав: BOLOHAN DANIIL</Text>
    </SafeAreaView>
  );
}
