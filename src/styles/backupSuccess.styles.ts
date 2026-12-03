import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 28,
    paddingBottom: 38,
    zIndex: 1,
  },
  bottomDecoration: {
    position: "absolute",
    left: -90,
    right: -90,
    bottom: -155,
    height: 260,
    borderRadius: 220,
    backgroundColor: "#EFF6FF",
  },
  iconWrapper: {
    width: 152,
    height: 152,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 17,
  },
  raysContainer: {
    position: "absolute",
    width: 152,
    height: 152,
  },
  ray: {
    position: "absolute",
    width: 3,
    height: 15,
    borderRadius: 2,
    backgroundColor: "#93C5FD",
  },
  rayTop: {
    left: 74,
    top: 0,
  },
  rayTopRight: {
    right: 25,
    top: 18,
    transform: [{ rotate: "45deg" }],
  },
  rayRight: {
    right: 7,
    top: 69,
    transform: [{ rotate: "90deg" }],
  },
  rayBottomRight: {
    right: 25,
    bottom: 18,
    transform: [{ rotate: "135deg" }],
  },
  rayLeft: {
    left: 7,
    top: 69,
    transform: [{ rotate: "90deg" }],
  },
  rayTopLeft: {
    left: 25,
    top: 18,
    transform: [{ rotate: "-45deg" }],
  },
  successIcon: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: "#475467",
    textAlign: "center",
    lineHeight: 21,
    marginBottom: 34,
  },
  primaryButton: {
    width: "100%",
    height: 49,
    borderRadius: 12,
    backgroundColor: "#2563EB",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 9,
    marginBottom: 12,
  },
  primaryButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  secondaryButton: {
    width: "100%",
    height: 49,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#2563EB",
  },
});

export default styles;
