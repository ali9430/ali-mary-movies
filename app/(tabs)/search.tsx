import { useState } from "react";
import {
  ScrollView,
  Text,
  View,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
} from "react-native";
import { router } from "expo-router";

import { ScreenContainer } from "@/components/screen-container";
import { MovieCard } from "@/components/movie-card";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { MOVIES, GENRES, Movie } from "@/data/movies";

const RECENT_SEARCHES = ["جدایی نادر از سیمین", "اینسپشن", "پدرخوانده"];

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      const results = MOVIES.filter(
        (m) =>
          m.title.includes(query) ||
          m.titleEn.toLowerCase().includes(query.toLowerCase()) ||
          m.director.includes(query) ||
          m.cast.some((c) => c.includes(query))
      );
      setSearchResults(results);
      setHasSearched(true);
    } else {
      setSearchResults([]);
      setHasSearched(false);
    }
  };

  const handleMoviePress = (movie: Movie) => {
    router.push({
      pathname: "/movie/[id]",
      params: { id: movie.id },
    });
  };

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>جستجو</Text>
        </View>

        {/* Search Input */}
        <View style={styles.searchContainer}>
          <IconSymbol name="magnifyingglass" size={22} color="#9CA3AF" />
          <TextInput
            style={styles.searchInput}
            placeholder="نام فیلم، بازیگر یا کارگردان..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={handleSearch}
            textAlign="right"
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => handleSearch("")}>
              <IconSymbol name="xmark" size={20} color="#9CA3AF" />
            </Pressable>
          )}
        </View>

        {/* Search Results */}
        {hasSearched && (
          <View style={styles.resultsSection}>
            <Text style={styles.resultsTitle}>
              {searchResults.length > 0
                ? `${searchResults.length} نتیجه یافت شد`
                : "نتیجه‌ای یافت نشد"}
            </Text>
            {searchResults.length > 0 && (
              <View style={styles.resultsGrid}>
                {searchResults.map((movie) => (
                  <View key={movie.id} style={styles.resultItem}>
                    <MovieCard
                      movie={movie}
                      onPress={() => handleMoviePress(movie)}
                      size="medium"
                    />
                  </View>
                ))}
              </View>
            )}
          </View>
        )}

        {/* Recent Searches */}
        {!hasSearched && (
          <>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>جستجوهای اخیر</Text>
              <View style={styles.recentList}>
                {RECENT_SEARCHES.map((search, index) => (
                  <Pressable
                    key={index}
                    style={styles.recentItem}
                    onPress={() => handleSearch(search)}
                  >
                    <IconSymbol name="xmark" size={16} color="#9CA3AF" />
                    <Text style={styles.recentText}>{search}</Text>
                    <IconSymbol name="clock.fill" size={18} color="#9CA3AF" />
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Genres */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>دسته‌بندی‌ها</Text>
              <View style={styles.genresGrid}>
                {GENRES.map((genre) => (
                  <Pressable
                    key={genre.id}
                    style={[styles.genreCard, { backgroundColor: genre.color + "20" }]}
                    onPress={() => {}}
                  >
                    <IconSymbol
                      name={genre.icon as any}
                      size={24}
                      color={genre.color}
                    />
                    <Text style={[styles.genreText, { color: genre.color }]}>
                      {genre.title}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Popular Searches */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>پرجستجوترین</Text>
              <View style={styles.popularList}>
                {MOVIES.slice(0, 5).map((movie, index) => (
                  <Pressable
                    key={movie.id}
                    style={styles.popularItem}
                    onPress={() => handleMoviePress(movie)}
                  >
                    <IconSymbol name="chevron.right" size={16} color="#9CA3AF" />
                    <Text style={styles.popularText}>{movie.title}</Text>
                    <Text style={styles.popularNumber}>{index + 1}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </>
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
    paddingBottom: 16,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "right",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    marginHorizontal: 16,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 16,
  },
  resultsSection: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  resultsTitle: {
    color: "#9CA3AF",
    fontSize: 14,
    textAlign: "right",
    marginBottom: 16,
  },
  resultsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-end",
    gap: 12,
  },
  resultItem: {
    marginBottom: 8,
  },
  section: {
    marginTop: 28,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "right",
    marginBottom: 16,
  },
  recentList: {
    gap: 8,
  },
  recentItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    backgroundColor: "#1A1A1A",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    gap: 12,
  },
  recentText: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 15,
    textAlign: "right",
  },
  genresGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "flex-end",
  },
  genreCard: {
    width: "47%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderRadius: 12,
    gap: 10,
  },
  genreText: {
    fontSize: 15,
    fontWeight: "600",
  },
  popularList: {
    gap: 4,
  },
  popularItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#2D2D2D",
    gap: 12,
  },
  popularText: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 15,
    textAlign: "right",
  },
  popularNumber: {
    color: "#D4A574",
    fontSize: 18,
    fontWeight: "bold",
    width: 28,
    textAlign: "center",
  },
  bottomPadding: {
    height: 20,
  },
});
