import { useLocalSearchParams, router } from "expo-router";
import {
  ScrollView,
  Text,
  View,
  Pressable,
  StyleSheet,
  Dimensions,
} from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { MovieCard } from "@/components/movie-card";
import { getMovieById, MOVIES, Movie } from "@/data/movies";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

export default function MovieDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const movie = getMovieById(id || "1");

  if (!movie) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>فیلم یافت نشد</Text>
      </View>
    );
  }

  const similarMovies = MOVIES.filter(
    (m) => m.id !== movie.id && m.genre.some((g) => movie.genre.includes(g))
  ).slice(0, 5);

  const handlePlay = () => {
    router.push({
      pathname: "/player/[id]",
      params: { id: movie.id },
    });
  };

  const handleWatchTogether = () => {
    router.push({
      pathname: "/create-room/[id]",
      params: { id: movie.id },
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Backdrop Image */}
        <View style={styles.backdropContainer}>
          <Image
            source={{ uri: movie.backdrop || movie.poster }}
            style={styles.backdrop}
            contentFit="cover"
          />
          <LinearGradient
            colors={["transparent", "#0D0D0D"]}
            style={styles.gradient}
          />
          
          {/* Back Button */}
          <Pressable
            style={[styles.backButton, { top: insets.top + 8 }]}
            onPress={() => router.back()}
          >
            <IconSymbol name="arrow.left" size={24} color="#FFFFFF" />
          </Pressable>

          {/* Share Button */}
          <Pressable
            style={[styles.shareButton, { top: insets.top + 8 }]}
            onPress={() => {}}
          >
            <IconSymbol name="square.and.arrow.up" size={22} color="#FFFFFF" />
          </Pressable>

          {/* App Logo */}
          <Text style={styles.appLogo}>علی و ماری</Text>
        </View>

        {/* Movie Info */}
        <View style={styles.infoContainer}>
          <View style={styles.titleRow}>
            <View style={styles.ratingContainer}>
              <Text style={styles.imdbText}>IMDB {movie.rating.toFixed(1)}/10</Text>
              <View style={styles.stars}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <IconSymbol
                    key={star}
                    name="star.fill"
                    size={16}
                    color={star <= Math.round(movie.rating / 2) ? "#FBBF24" : "#2D2D2D"}
                  />
                ))}
              </View>
            </View>
            <View style={styles.titleContainer}>
              <Text style={styles.title}>{movie.title}</Text>
              <Text style={styles.titleEn}>{movie.titleEn}</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <Pressable
              style={styles.playButton}
              onPress={handlePlay}
            >
              <IconSymbol name="play.fill" size={20} color="#0D0D0D" />
              <Text style={styles.playButtonText}>پخش</Text>
            </Pressable>
            <Pressable
              style={styles.watchTogetherButton}
              onPress={handleWatchTogether}
            >
              <IconSymbol name="person.2.fill" size={20} color="#D4A574" />
              <Text style={styles.watchTogetherText}>تماشای گروهی</Text>
            </Pressable>
          </View>

          <Pressable style={styles.addToListButton}>
            <IconSymbol name="plus" size={20} color="#D4A574" />
            <Text style={styles.addToListText}>افزودن به لیست</Text>
          </Pressable>

          {/* Movie Details */}
          <View style={styles.detailsSection}>
            <View style={styles.detailRow}>
              <Text style={styles.detailValue}>{movie.director}</Text>
              <Text style={styles.detailLabel}>کارگردان:</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailValue}>{movie.cast.join("، ")}</Text>
              <Text style={styles.detailLabel}>بازیگران:</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailValue}>{movie.genre.join("، ")}</Text>
              <Text style={styles.detailLabel}>ژانر:</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailValue}>{movie.year}</Text>
              <Text style={styles.detailLabel}>سال:</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailValue}>{movie.duration}</Text>
              <Text style={styles.detailLabel}>مدت:</Text>
            </View>
          </View>

          {/* Synopsis */}
          <View style={styles.synopsisSection}>
            <Text style={styles.synopsisTitle}>خلاصه داستان</Text>
            <Text style={styles.synopsisText}>{movie.synopsis}</Text>
          </View>

          {/* Similar Movies */}
          {similarMovies.length > 0 && (
            <View style={styles.similarSection}>
              <Text style={styles.similarTitle}>فیلم‌های مشابه</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.similarList}
              >
                {similarMovies.map((m) => (
                  <MovieCard
                    key={m.id}
                    movie={m}
                    onPress={() =>
                      router.push({
                        pathname: "/movie/[id]",
                        params: { id: m.id },
                      })
                    }
                    size="small"
                  />
                ))}
              </ScrollView>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0D0D",
  },
  scrollContent: {
    paddingBottom: 40,
  },
  backdropContainer: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT * 0.45,
    position: "relative",
  },
  backdrop: {
    width: "100%",
    height: "100%",
  },
  gradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "50%",
  },
  backButton: {
    position: "absolute",
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  shareButton: {
    position: "absolute",
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  appLogo: {
    position: "absolute",
    top: 60,
    alignSelf: "center",
    color: "#D4A574",
    fontSize: 16,
    fontWeight: "600",
  },
  infoContainer: {
    paddingHorizontal: 16,
    marginTop: -40,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  titleContainer: {
    flex: 1,
    alignItems: "flex-end",
  },
  title: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "right",
  },
  titleEn: {
    color: "#9CA3AF",
    fontSize: 14,
    marginTop: 4,
  },
  ratingContainer: {
    alignItems: "flex-start",
  },
  stars: {
    flexDirection: "row",
    gap: 2,
  },
  imdbText: {
    color: "#9CA3AF",
    fontSize: 12,
    marginTop: 4,
  },
  actionButtons: {
    flexDirection: "row",
    gap: 12,
    marginTop: 20,
  },
  playButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#D4A574",
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  playButtonText: {
    color: "#0D0D0D",
    fontSize: 16,
    fontWeight: "bold",
  },
  watchTogetherButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D4A574",
    gap: 8,
  },
  watchTogetherText: {
    color: "#D4A574",
    fontSize: 16,
    fontWeight: "600",
  },
  addToListButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2D2D2D",
    gap: 8,
    marginTop: 12,
  },
  addToListText: {
    color: "#D4A574",
    fontSize: 14,
  },
  detailsSection: {
    marginTop: 24,
    backgroundColor: "#1A1A1A",
    borderRadius: 12,
    padding: 16,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#2D2D2D",
  },
  detailLabel: {
    color: "#9CA3AF",
    fontSize: 14,
    marginLeft: 8,
  },
  detailValue: {
    color: "#FFFFFF",
    fontSize: 14,
    flex: 1,
    textAlign: "right",
  },
  synopsisSection: {
    marginTop: 24,
  },
  synopsisTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "right",
    marginBottom: 12,
  },
  synopsisText: {
    color: "#9CA3AF",
    fontSize: 14,
    lineHeight: 24,
    textAlign: "right",
  },
  similarSection: {
    marginTop: 24,
  },
  similarTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "right",
    marginBottom: 12,
  },
  similarList: {
    flexDirection: "row-reverse",
  },
  errorText: {
    color: "#FFFFFF",
    fontSize: 18,
    textAlign: "center",
    marginTop: 100,
  },
});
