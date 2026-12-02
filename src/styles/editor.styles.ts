import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  centered: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    padding: 28,
  },

  loadingText: {
    marginTop: 14,
    color: "#667085",
    fontSize: 14,
  },

  missingTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    marginTop: 18,
  },

  missingText: {
    fontSize: 14,
    color: "#667085",
    textAlign: "center",
    marginTop: 8,
    lineHeight: 21,
  },

  backButton: {
    marginTop: 24,
    backgroundColor: "#2563EB",
    paddingHorizontal: 24,
    paddingVertical: 13,
    borderRadius: 12,
  },

  backButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 14,
  },

  toolbar: {
    height: 58,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#F0F1F3",
    gap: 9,
  },

  toolbarButton: {
    width: 39,
    height: 39,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },

  saveIndicator: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingLeft: 8,
  },

  saveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#F59E0B",
  },

  savedDot: {
    backgroundColor: "#12B76A",
  },

  failedDot: {
    backgroundColor: "#F04438",
  },

  saveText: {
    fontSize: 12,
    color: "#667085",
    fontWeight: "500",
  },

  errorBanner: {
    marginHorizontal: 18,
    marginTop: 12,
    padding: 12,
    backgroundColor: "#FEF3F2",
    borderRadius: 10,
  },

  errorText: {
    fontSize: 12,
    color: "#B42318",
    lineHeight: 18,
  },

  keyboardArea: {
    flex: 1,
  },

  editorScroll: {
    flex: 1,
  },

  editorContent: {
    paddingHorizontal: 23,
    paddingTop: 27,
    paddingBottom: 100,
    flexGrow: 1,
  },

  titleInput: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: "800",
    color: "#111827",
    padding: 0,
    marginBottom: 14,
    minHeight: 42,
  },

  metadataRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginBottom: 25,
  },

  metadataText: {
    fontSize: 12,
    color: "#98A2B3",
  },

  bodyInput: {
    flex: 1,
    minHeight: 350,
    fontSize: 16,
    lineHeight: 27,
    color: "#344054",
    padding: 0,
  },
});

export default styles;
