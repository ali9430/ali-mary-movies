import { useRef, useState } from "react";
import {
  ScrollView,
  Text,
  View,
  FlatList,
  Pressable,
  TextInput,
  StyleSheet,
  Dimensions,
} from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";

import { ScreenContainer } from "@/components/screen-container";
import { MovieCard } from "@/components/movie-card";
import { FeaturedBanner } from "@/components/featured-banner";
import { IconSymbol } from "@/components/ui/icon-symbol";
import {
  MOVIES,
  CATEGORIES,
  getFeaturedMovies,
  getIranianMovies,
  getForeignMovies,
  Movie,
} from "@/data/movies";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function HomeScreen() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const scrollRef = useRef<ScrollView>(null);

  const featuredMovies = getFeaturedMovies();

  const getFilteredMovies = () => {
    let movies = MOVIES;
    if (selectedCategory === "iranian") {
      movies = getIranianMovies();
    } else if (selectedCategory === "foreign") {
      movies = getForeignMovies();
    }
    if (searchQuery) {
      movies = movies.filter(
        (m) =>
          m.title.includes(searchQuery) ||
          m.titleEn.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return movies;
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
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Pressable style={styles.notificationBtn}>
              <IconSymbol name="gear" size={24} color="#FFFFFF" />
            </Pressable>
          </View>
          <View style={styles.headerRight}>
            <Text style={styles.greeting}>سلام، خوش آمدید</Text>
            <View style={styles.avatarContainer}>
              <IconSymbol name="person.fill" size={20} color="#D4A574" />
            </View>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <IconSymbol name="magnifyingglass" size={20} color="#9CA3AF" />
          <TextInput
            style={styles.searchInput}
            placeholder="جستجوی فیلم..."
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
            textAlign="right"
          />
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
          style={styles.categoriesScroll}
        >
          {CATEGORIES.map((category) => (
            <Pressable
              key={category.id}
              onPress={() => setSelectedCategory(category.id)}
              style={[
                styles.categoryBtn,
                selectedCategory === category.id && styles.categoryBtnActive,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category.id && styles.categoryTextActive,
                ]}
              >
                {category.title}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Featured Banner */}
        {featuredMovies.length > 0 && (
          <View style={styles.featuredSection}>
            <ScrollView
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.featuredScroll}
            >
              {featuredMovies.map((movie) => (
                <View key={movie.id} style={styles.featuredItem}>
                  <FeaturedBanner
                    movie={movie}
                    onPress={() => handleMoviePress(movie)}
                  />
                </View>
              ))}
            </ScrollView>
            <View style={styles.dotsContainer}>
              {featuredMovies.map((_, index) => (
                <View
                  key={index}
                  style={[styles.dot, index === 0 && styles.dotActive]}
                />
              ))}
            </View>
          </View>
        )}

        {/* Recommended Movies */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Pressable>
              <Text style={styles.seeAll}>مشاهده همه</Text>
            </Pressable>
            <Text style={styles.sectionTitle}>فیلم‌های پیشنهادی</Text>
          </View>
          <FlatList
            data={getFilteredMovies()}
            horizontal
            inverted
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.moviesList}
            renderItem={({ item }) => (
              <MovieCard
                movie={item}
                onPress={() => handleMoviePress(item)}
                size="medium"
              />
            )}
          />
        </View>

        {/* Iranian Movies */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Pressable>
              <Text style={styles.seeAll}>مشاهده همه</Text>
            </Pressable>
            <Text style={styles.sectionTitle}>فیلم‌های ایرانی</Text>
          </View>
          <FlatList
            data={getIranianMovies()}
            horizontal
            inverted
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.moviesList}
            renderItem={({ item }) => (
              <MovieCard
                movie={item}
                onPress={() => handleMoviePress(item)}
                size="medium"
              />
            )}
          />
        </View>

        {/* Foreign Movies */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Pressable>
              <Text style={styles.seeAll}>مشاهده همه</Text>
            </Pressable>
            <Text style={styles.sectionTitle}>فیلم‌های خارجی</Text>
          </View>
          <FlatList
            data={getForeignMovies()}
            horizontal
            inverted
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.moviesList}
            renderItem={({ item }) => (
              <MovieCard
                movie={item}
                onPress={() => handleMoviePress(item)}
                size="medium"
              />
            )}
          />
        </View>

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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  greeting: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#1A1A1A",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#D4A574",
  },
  notificationBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#1A1A1A",
    justifyContent: "center",
    alignItems: "center",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    marginHorizontal: 16,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 15,
  },
  categoriesScroll: {
    marginTop: 16,
  },
  categoriesContainer: {
    paddingHorizontal: 16,
    gap: 8,
    flexDirection: "row-reverse",
  },
  categoryBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: "#1A1A1A",
  },
  categoryBtnActive: {
    backgroundColor: "#D4A574",
  },
  categoryText: {
    color: "#9CA3AF",
    fontSize: 14,
    fontWeight: "500",
  },
  categoryTextActive: {
    color: "#0D0D0D",
    fontWeight: "600",
  },
  featuredSection: {
    marginTop: 20,
    paddingHorizontal: 16,
  },
  featuredScroll: {
    gap: 12,
  },
  featuredItem: {
    marginRight: 12,
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 12,
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#2D2D2D",
  },
  dotActive: {
    backgroundColor: "#D4A574",
    width: 24,
  },
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
  seeAll: {
    color: "#D4A574",
    fontSize: 14,
  },
  moviesList: {
    paddingHorizontal: 16,
  },
  bottomPadding: {
    height: 20,
  },
});
