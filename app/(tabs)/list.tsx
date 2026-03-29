import React from "react";
import { FlatList, SafeAreaView, Text, View } from "react-native";
import { globalStyles } from "../../styles/global";

const demoItems = [
  { id: "1", title: "Практична робота 1" },
  { id: "2", title: "Практична робота 2" },
  { id: "3", title: "Лабораторна робота 6" },
];

export default function ListScreen() {
  return (
    <SafeAreaView style={globalStyles.container}>
      <Text style={globalStyles.titleText}>Список робіт — BOLOHAN</Text>

      <FlatList
        data={demoItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ width: "100%", gap: 10, paddingTop: 8 }}
        renderItem={({ item }) => (
          <View style={globalStyles.card}>
            <Text style={globalStyles.text}>{item.title}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
