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
    gap: 9,
    paddingHorizontal: 20,
    paddingTop: 13,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F1F3",
  },
  headerIcon: {
    color: "#111827",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111827",
    letterSpacing: -0.3,
  },
  settingsList: {
    paddingHorizontal: 20,
    paddingTop: 2,
  },
  row: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#EDF0F3",
    gap: 12,
  },
  rowIcon: {
    width: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  rowContent: {
    flex: 1,
    gap: 2,
  },
  rowTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  rowSubtitle: {
    fontSize: 12,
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
