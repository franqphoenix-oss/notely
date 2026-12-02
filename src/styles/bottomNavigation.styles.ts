import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    height: 68,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#F0F1F3",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 15,
  },

  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },

  label: {
    fontSize: 11,
    fontWeight: "500",
    color: "#98A2B3",
  },

  activeLabel: {
    color: "#2563EB",
    fontWeight: "700",
  },
});

export default styles;
