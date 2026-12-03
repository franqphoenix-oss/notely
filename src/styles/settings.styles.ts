import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingHorizontal: 20, paddingBottom: 22 },
  header: {
    minHeight: 82,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  headerIconTile: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { fontSize: 22, fontWeight: "800", letterSpacing: -0.4 },
  headerSubtitle: { fontSize: 12, marginTop: 3 },
  darkModeCard: {
    height: 72,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    marginBottom: 18,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.8,
    marginTop: 2,
    marginBottom: 8,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
    marginBottom: 16,
  },
  row: {
    minHeight: 68,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    gap: 11,
  },
  dangerRow: {
    minHeight: 68,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#FECACA",
  },
  iconTile: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  normalIconTile: {
    backgroundColor: "#EFF6FF",
  },
  dangerIconTile: {
    borderWidth: 1,
  },
  rowContent: { flex: 1, gap: 3 },
  rowTitle: { fontSize: 14, fontWeight: "800" },
  rowSubtitle: { fontSize: 12, color: "#667085" },
});
