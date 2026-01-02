import { Image } from "expo-image";
import { Pressable, Text, View, StyleSheet } from "react-native";
import { IconSymbol } from "./ui/icon-symbol";
import { Movie } from "@/data/movies";

interface MovieCardProps {
  movie: Movie;
  onPress: () => void;
  size?: "small" | "medium" | "large";
}

export function MovieCard({ movie, onPress, size = "medium" }: MovieCardProps) {
  const dimensions = {
    small: { width: 100, height: 150 },
    medium: { width: 140, height: 200 },
    large: { width: 180, height: 260 },
  };

  const { width, height } = dimensions[size];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        { width },
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.imageContainer, { height }]}>
        <Image
          source={{ uri: movie.poster }}
          style={styles.image}
          contentFit="cover"
          transition={200}
        />
        <View style={styles.ratingBadge}>
          <IconSymbol name="star.fill" size={12} color="#FBBF24" />
          <Text style={styles.ratingText}>{movie.rating.toFixed(1)}</Text>
        </View>
      </View>
      <Text style={styles.title} numberOfLines={1}>
        {movie.title}
      </Text>
      <Text style={styles.genre} numberOfLines={1}>
        {movie.genre[0]}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    marginRight: 12,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  imageContainer: {
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#1A1A1A",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  ratingBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.7)",
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
    gap: 3,
  },
  ratingText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "600",
  },
  title: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
    marginTop: 8,
    textAlign: "right",
  },
  genre: {
    color: "#9CA3AF",
    fontSize: 11,
    marginTop: 2,
    textAlign: "right",
  },
});
