import { StatusBar } from "expo-status-bar";
import { NavigationContainer, ParamListBase } from "@react-navigation/native";
import { createNativeStackNavigator, NativeStackScreenProps } from "@react-navigation/native-stack";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import React from "react";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  FlatList
} from "react-native";
import { languageLabels, lessonCatalog, progressOverview } from "@openlingo/shared";

const Stack = createNativeStackNavigator();

type LessonScreenProps = NativeStackScreenProps<ParamListBase, "Lesson">;

type HomeScreenProps = NativeStackScreenProps<ParamListBase, "Home">;

function HomeScreen({ navigation }: HomeScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.hero}>
          <Text style={styles.badge}>Community built</Text>
          <Text style={styles.heroTitle}>OpenLingo on the go</Text>
          <Text style={styles.heroCopy}>
            Seamless practice between web and mobile. Keep streaks alive, track xp, and explore new
            lessons built by contributors.
          </Text>
          <View style={styles.ctaRow}>
            <TouchableOpacity style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>Start session</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => navigation.navigate("Lesson", { lessonId: lessonCatalog[0].id })}
            >
              <Text style={styles.secondaryButtonText}>Resume lesson</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Progress snapshot</Text>
        <View style={styles.progressGrid}>
          {progressOverview.map((item) => (
            <View key={item.language} style={styles.progressCard}>
              <Text style={styles.progressLanguage}>{languageLabels[item.language]}</Text>
              <Text style={styles.progressStreak}>{item.streak}-day streak</Text>
              <View style={styles.progressBar}>
                <View
                  style={[styles.progressFill, { width: `${Math.min(100, (item.weeklyXp / (item.dailyGoal * 7)) * 100)}%` }]}
                />
              </View>
              <Text style={styles.progressCopy}>{item.weeklyXp} XP this week</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Continue learning</Text>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={lessonCatalog}
          keyExtractor={(lesson) => lesson.id}
          contentContainerStyle={styles.lessonList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.lessonCard}
              onPress={() => navigation.navigate("Lesson", { lessonId: item.id })}
            >
              <Text style={styles.lessonBadge}>{languageLabels[item.language]}</Text>
              <Text style={styles.lessonTitle}>{item.title}</Text>
              <Text style={styles.lessonCopy}>{item.description}</Text>
              <Text style={styles.lessonMeta}>{item.level.toUpperCase()} - {item.xp} XP</Text>
            </TouchableOpacity>
          )}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

function LessonScreen({ route, navigation }: LessonScreenProps) {
  const lessonId = route.params?.lessonId as string;
  const lesson = lessonCatalog.find((item) => item.id === lessonId) ?? lessonCatalog[0];

  return (
    <SafeAreaView style={styles.safeArea}> 
      <ScrollView contentContainerStyle={styles.lessonDetail}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backLink}>Back to dashboard</Text>
        </TouchableOpacity>
        <Text style={styles.badge}>{languageLabels[lesson.language]}</Text>
        <Text style={styles.heroTitle}>{lesson.title}</Text>
        <Text style={styles.heroCopy}>{lesson.description}</Text>
        <View style={styles.lessonDetailCard}>
          <Text style={styles.lessonMeta}>Focus: {lesson.focus}</Text>
          <Text style={styles.lessonMeta}>Level: {lesson.level}</Text>
          <Text style={styles.lessonMeta}>Reward: {lesson.xp} XP</Text>
        </View>
        <Text style={styles.sectionTitle}>What you will practice</Text>
        <View style={styles.checklist}>
          <Text style={styles.checklistItem}>- Guided pronunciation drills</Text>
          <Text style={styles.checklistItem}>- Real conversation prompts</Text>
          <Text style={styles.checklistItem}>- Quick review flashcards</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Stack.Navigator>
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Lesson"
            component={LessonScreen}
            options={{ title: "Lesson overview" }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f4f6fb"
  },
  scrollContent: {
    padding: 24,
    gap: 24
  },
  hero: {
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 24,
    gap: 12,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 4
  },
  badge: {
    textTransform: "uppercase",
    letterSpacing: 1,
    fontSize: 12,
    fontWeight: "600",
    color: "#16a34a"
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#0f172a"
  },
  heroCopy: {
    fontSize: 16,
    lineHeight: 24,
    color: "#475467"
  },
  ctaRow: {
    flexDirection: "row",
    gap: 12
  },
  primaryButton: {
    backgroundColor: "#16a34a",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 999
  },
  primaryButtonText: {
    color: "#ffffff",
    fontWeight: "600"
  },
  secondaryButton: {
    borderRadius: 999,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: "#16a34a33"
  },
  secondaryButtonText: {
    color: "#16a34a",
    fontWeight: "600"
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1d2939"
  },
  progressGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16
  },
  progressCard: {
    flexBasis: "48%",
    minWidth: 160,
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 16,
    gap: 8,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2
  },
  progressLanguage: {
    color: "#16a34a",
    fontWeight: "600"
  },
  progressStreak: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0f172a"
  },
  progressBar: {
    height: 6,
    borderRadius: 999,
    backgroundColor: "#e4e7ec",
    overflow: "hidden"
  },
  progressFill: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: "#16a34a"
  },
  progressCopy: {
    color: "#475467"
  },
  lessonList: {
    gap: 16
  },
  lessonCard: {
    width: 240,
    backgroundColor: "#0f172a",
    borderRadius: 20,
    padding: 20,
    marginRight: 16,
    gap: 10
  },
  lessonBadge: {
    color: "#a7f3d0",
    fontWeight: "600",
    letterSpacing: 0.5
  },
  lessonTitle: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700"
  },
  lessonCopy: {
    color: "#e2e8f0",
    fontSize: 14,
    lineHeight: 20
  },
  lessonMeta: {
    color: "#a7f3d0",
    fontSize: 12,
    textTransform: "uppercase"
  },
  lessonDetail: {
    padding: 24,
    gap: 16
  },
  backLink: {
    color: "#16a34a",
    fontWeight: "600"
  },
  lessonDetailCard: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 16,
    gap: 8,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 3
  },
  checklist: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 16,
    gap: 8
  },
  checklistItem: {
    color: "#1d2939",
    fontSize: 14
  }
});
