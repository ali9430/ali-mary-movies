import { Image } from "expo-image";
import { Pressable, Text, View, StyleSheet, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { IconSymbol } from "./ui/icon-symbol";
import { Movie } from "@/data/movies";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const BANNER_WIDTH = SCREEN_WIDTH - 32;
const BANNER_HEIGHT = 200;

interface FeaturedBannerProps {
  movie: Movie;
  onPress: () => void;
}

export function FeaturedBanner({ movie, onPress }: FeaturedBannerProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
      ]}
    >
      <Image
        source={{ uri: movie.backdrop || movie.poster }}
        style={styles.image}
        contentFit="cover"
        transition={300}
      />
      <LinearGradient
        colors={["transparent", "rgba(0,0,0,0.9)"]}
        style={styles.gradient}
      />
      <View style={styles.content}>
        <Text style={styles.title}>{movie.title}</Text>
        <View style={styles.meta}>
          <View style={styles.ratingContainer}>
            <IconSymbol name="star.fill" size={14} color="#FBBF24" />
            <Text style={styles.rating}>{movie.rating.toFixed(1)}</Text>
          </View>
          <Text style={styles.year}>{movie.year}</Text>
          <Text style={styles.genre}>{movie.genre[0]}</Text>
        </View>
      </View>
      <View style={styles.playButton}>
        <IconSymbol name="play.fill" size={20} color="#0D0D0D" />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: BANNER_WIDTH,
    height: BANNER_HEIGHT,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#1A1A1A",
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  image: {
    width: "100%",
    height: "100%",
  },
  gradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "60%",
  },
  content: {
    position: "absolute",
    bottom: 16,
    right: 16,
    left: 16,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "right",
    marginBottom: 8,
  },
  meta: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 12,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  rating: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },
  year: {
    color: "#9CA3AF",
    fontSize: 13,
  },
  genre: {
    color: "#9CA3AF",
    fontSize: 13,
  },
  playButton: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: [{ translateX: -24 }, { translateY: -24 }],
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#D4A574",
    justifyContent: "center",
    alignItems: "center",
  },
});
