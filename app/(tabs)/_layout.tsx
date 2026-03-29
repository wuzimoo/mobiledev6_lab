import React from "react";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Головна — BOLOHAN",
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Профіль — BOLOHAN",
        }}
      />
      <Tabs.Screen
        name="list"
        options={{
          title: "Список — BOLOHAN",
        }}
      />
      <Tabs.Screen
        name="network"
        options={{
          title: "Мережа — BOLOHAN",
        }}
      />
    </Tabs>
  );
}
