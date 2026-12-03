import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F1F3",
  },
  headerIcon: {
    color: "#111827",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#111827",
    letterSpacing: -0.3,
  },
  settingsList: {
    paddingHorizontal: 22,
    paddingTop: 4,
  },
  row: {
    minHeight: 61,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    gap: 13,
  },
  rowIcon: {
    width: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  rowContent: {
    flex: 1,
    gap: 3,
  },
  rowTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
  },
  rowSubtitle: {
    fontSize: 10,
    color: "#667085",
  },
  chevron: {
    marginLeft: 4,
  },
  dangerTitle: {
    color: "#DC2626",
  },
});

export default styles;
