
import { MaterialCommunityIcons } from "@expo/vector-icons";
import {
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BREAKPOINTS = {
  tablet: 768,
  largeTablet: 1024,
};

const featureCards = [
  {
    title: "Dashboard",
    description: "Ringkasan singkat performa bisnis Anda.",
    icon: "view-dashboard-outline",
    color: "#FFB86B",
  },
  {
    title: "Calendar",
    description: "Atur jadwal meeting dan to-do secara terstruktur.",
    icon: "calendar-month",
    color: "#7BD389",
  },
  {
    title: "Tasks",
    description: "Lacak progres tugas tim secara real-time.",
    icon: "playlist-check",
    color: "#6EA8FE",
  },
  {
    title: "Messages",
    description: "Komunikasi cepat antar anggota tim.",
    icon: "message-text-outline",
    color: "#F48FB1",
  },
];

export default function HomeScreen() {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const isTablet = width >= BREAKPOINTS.tablet;
  const isLargeTablet = width >= BREAKPOINTS.largeTablet;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={[
          styles.container,
          isTablet ? styles.containerTablet : styles.containerMobile,
        ]}
      >
        <View
          style={[
            styles.hero,
            isLargeTablet ? styles.heroLargeTablet : isTablet ? styles.heroTablet : styles.heroMobile,
          ]}
        >
          <Text style={styles.overline}>{isLargeTablet ? "Large Tablet" : isTablet ? "Tablet" : "Mobile"} View</Text>
          <Text style={styles.title}>Dashboard Responsive</Text>
          <Text style={styles.subtitle}>
            Contoh layout yang otomatis menyesuaikan tampilan tablet & ponsel.
          </Text>
        </View>

        <View
          style={[
            styles.cardGrid,
            isLargeTablet ? styles.cardGridLargeTablet : isTablet ? styles.cardGridTablet : styles.cardGridMobile,
          ]}
        >
          {featureCards.map((card) => {
            const iconSize = isLargeTablet ? 72 : isTablet ? (isLandscape ? 56 : 48) : isLandscape ? 48 : 40;
            return (
              <View
                key={card.title}
                style={[
                  styles.card,
                  isLargeTablet ? styles.cardLargeTablet : isTablet ? styles.cardTablet : styles.cardMobile,
                ]}
              >
                <View style={styles.cardHeader}>
                  <MaterialCommunityIcons name={card.icon as any} size={iconSize} color={card.color} style={styles.cardIcon} />
                  <Text style={styles.cardTitle}>{card.title}</Text>
                </View>
                <Text style={styles.cardDesc}>{card.description}</Text>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0B1120",
  },
  container: {
    flexGrow: 1,
    gap: 24,
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  containerMobile: {
    alignItems: "stretch",
  },
  containerTablet: {
    maxWidth: 960,
    alignSelf: "center",
  },
  hero: {
    borderRadius: 24,
    padding: 24,
    backgroundColor: "#111C33",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
  },
  heroMobile: {
    alignItems: "flex-start",
  },
  heroTablet: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 24,
  },
  overline: {
    color: "#8AB4FF",
    letterSpacing: 1,
    fontSize: 12,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
  },
  subtitle: {
    color: "#B8C6E3",
    fontSize: 16,
    marginTop: 8,
  },
  cardGrid: {
    flexWrap: "wrap",
  },
  cardGridMobile: {
    flexDirection: "column",
    gap: 12,
  },
  cardGridTablet: {
    flexDirection: "row",
    gap: 16,
    justifyContent: "space-between",
  },
  card: {
    flexGrow: 1,
    borderRadius: 20,
    padding: 20,
    backgroundColor: "#162544",
  },
  cardMobile: {
    width: "100%",
  },
  cardTablet: {
    width: "48%",
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
  },
  cardDesc: {
    color: "#B8C6E3",
    fontSize: 14,
    lineHeight: 20,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  cardIcon: {
    marginRight: 12,
  },
  cardLargeTablet: {
    width: "31%",
  },
  cardGridLargeTablet: {
    flexDirection: "row",
    gap: 20,
    justifyContent: "space-between",
  },
  heroLargeTablet: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 32,
    padding: 32,
  },
});

