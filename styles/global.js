import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eef4ff",
    paddingHorizontal: 16,
    paddingTop: 16,
    alignItems: "center",
  },
  titleText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1f2937",
    textAlign: "center",
    marginBottom: 16,
  },
  input: {
    width: "100%",
    backgroundColor: "#ffffff",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#d5dceb",
    marginBottom: 10,
    color: "#111827",
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    minWidth: 130,
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 15,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
  },
  rowContainer: {
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
  },
  primaryButton: {
    backgroundColor: "#2563eb",
  },
  redBtn: {
    backgroundColor: "#dc2626",
  },
  card: {
    width: "100%",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#dde5f4",
  },
  text: {
    color: "#1f2937",
    fontSize: 16,
    lineHeight: 22,
  },
  weatherWrapper: {
    width: "100%",
    marginTop: 8,
  },
  errorText: {
    color: "#b91c1c",
    marginTop: 10,
    textAlign: "center",
  },
  weatherRow: {
    marginBottom: 6,
  },
});
