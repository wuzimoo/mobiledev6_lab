import React, { useState } from "react";
import { Alert, Image, Pressable, SafeAreaView, Text, TextInput, View } from "react-native";
import { globalStyles } from "../../styles/global";

export default function ProfileScreen() {
  const [fullName, setFullName] = useState("BOLOHAN DANIIL");
  const [group, setGroup] = useState("MobileDev");

  const handleSave = () => {
    Alert.alert("Збережено", `Ім'я: ${fullName}\nГрупа: ${group}`);
  };

  const handleClear = () => {
    setFullName("");
    setGroup("");
  };

  return (
    <SafeAreaView style={globalStyles.container}>
      <Text style={globalStyles.titleText}>Профіль студента — BOLOHAN DANIIL</Text>
      <Image
        source={{ uri: "https://i.pravatar.cc/200?img=12" }}
        style={globalStyles.avatar}
      />

      <TextInput
        value={fullName}
        onChangeText={setFullName}
        placeholder="Введіть ПІБ"
        style={globalStyles.input}
      />
      <TextInput
        value={group}
        onChangeText={setGroup}
        placeholder="Введіть групу"
        style={globalStyles.input}
      />

      <View style={globalStyles.rowContainer}>
        <Pressable style={[globalStyles.button, globalStyles.primaryButton]} onPress={handleSave}>
          <Text style={globalStyles.buttonText}>Зберегти</Text>
        </Pressable>
        <Pressable style={[globalStyles.button, globalStyles.redBtn]} onPress={handleClear}>
          <Text style={globalStyles.buttonText}>Очистити</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
