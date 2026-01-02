import { useState } from "react";
import {
  ScrollView,
  Text,
  View,
  Pressable,
  StyleSheet,
} from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { MOVIES, Movie } from "@/data/movies";

// Mock favorites - in real app this would come from storage
const MOCK_FAVORITES = MOVIES.slice(0, 4);

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState<Movie[]>(MOCK_FAVORITES);

  const handleMoviePress = (movie: Movie) => {
    router.push({
      pathname: "/movie/[id]",
      params: { id: movie.id },
    });
  };

  const handleRemoveFavorite = (movieId: string) => {
    setFavorites(favorites.filter((m) => m.id !== movieId));
  };

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>لیست من</Text>
          <Text style={styles.headerSubtitle}>{favorites.length} فیلم</Text>
        </View>

        {/* Favorites List */}
        {favorites.length > 0 ? (
          <View style={styles.listContainer}>
            {favorites.map((movie) => (
              <Pressable
                key={movie.id}
                style={styles.movieItem}
                onPress={() => handleMoviePress(movie)}
              >
                <Pressable
                  style={styles.removeButton}
                  onPress={() => handleRemoveFavorite(movie.id)}
                >
                  <IconSymbol name="xmark" size={16} color="#9CA3AF" />
                </Pressable>
                
                <View style={styles.movieInfo}>
                  <Text style={styles.movieTitle}>{movie.title}</Text>
                  <Text style={styles.movieMeta}>
                    {movie.year} • {movie.genre[0]} • {movie.duration}
                  </Text>
                  <View style={styles.ratingContainer}>
                    <Text style={styles.ratingText}>{movie.rating.toFixed(1)}</Text>
                    <IconSymbol name="star.fill" size={14} color="#FBBF24" />
                  </View>
                </View>
                
                <Image
                  source={{ uri: movie.poster }}
                  style={styles.moviePoster}
                  contentFit="cover"
                />
              </Pressable>
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <IconSymbol name="bookmark" size={48} color="#9CA3AF" />
            </View>
            <Text style={styles.emptyTitle}>لیست شما خالی است</Text>
            <Text style={styles.emptyText}>
              فیلم‌های مورد علاقه خود را به لیست اضافه کنید
            </Text>
            <Pressable
              style={styles.browseButton}
              onPress={() => router.push("/")}
            >
              <Text style={styles.browseButtonText}>مرور فیلم‌ها</Text>
            </Pressable>
          </View>
        )}

        <View style={styles.bottomPadding} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "right",
  },
  headerSubtitle: {
    color: "#9CA3AF",
    fontSize: 14,
    textAlign: "right",
    marginTop: 4,
  },
  listContainer: {
    paddingHorizontal: 16,
    gap: 12,
  },
  movieItem: {
    flexDirection: "row",
    backgroundColor: "#1A1A1A",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
  },
  moviePoster: {
    width: 80,
    height: 110,
    borderRadius: 8,
  },
  movieInfo: {
    flex: 1,
    paddingRight: 12,
    alignItems: "flex-end",
  },
  movieTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "right",
  },
  movieMeta: {
    color: "#9CA3AF",
    fontSize: 13,
    marginTop: 4,
    textAlign: "right",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 8,
  },
  ratingText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },
  removeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#2D2D2D",
    justifyContent: "center",
    alignItems: "center",
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    paddingTop: 100,
  },
  emptyIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#1A1A1A",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
  },
  emptyText: {
    color: "#9CA3AF",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 24,
  },
  browseButton: {
    backgroundColor: "#D4A574",
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
  },
  browseButtonText: {
    color: "#0D0D0D",
    fontSize: 16,
    fontWeight: "bold",
  },
  bottomPadding: {
    height: 20,
  },
});
