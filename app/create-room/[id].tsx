import { useState } from "react";
import { useLocalSearchParams, router } from "expo-router";
import {
  ScrollView,
  Text,
  View,
  Pressable,
  TextInput,
  StyleSheet,
  Share,
} from "react-native";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { getMovieById } from "@/data/movies";

export default function CreateRoomScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const movie = getMovieById(id || "1");
  
  const [roomName, setRoomName] = useState("");
  const [isPrivate, setIsPrivate] = useState(true);
  const [maxParticipants, setMaxParticipants] = useState(4);
  const [enableVoiceChat, setEnableVoiceChat] = useState(true);

  const roomCode = "ALI-" + Math.random().toString(36).substring(2, 8).toUpperCase();

  const handleCreateRoom = () => {
    // Navigate to watch together screen
    router.push({
      pathname: "/watch-together/[id]",
      params: { id: id || "1" },
    });
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `بیا با هم فیلم "${movie?.title}" رو تماشا کنیم!\nکد اتاق: ${roomCode}\nلینک: https://aliomary.app/room/${roomCode}`,
      });
    } catch (error) {
      console.log(error);
    }
  };

  if (!movie) {
    return (
      <ScreenContainer>
        <Text style={styles.errorText}>فیلم یافت نشد</Text>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <IconSymbol name="arrow.left" size={24} color="#FFFFFF" />
          </Pressable>
          <Text style={styles.headerTitle}>ایجاد اتاق تماشا</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Movie Preview */}
        <View style={styles.moviePreview}>
          <Image
            source={{ uri: movie.poster }}
            style={styles.moviePoster}
            contentFit="cover"
          />
          <View style={styles.movieInfo}>
            <Text style={styles.movieTitle}>{movie.title}</Text>
            <Text style={styles.movieMeta}>
              {movie.year} • {movie.duration}
            </Text>
          </View>
        </View>

        {/* Room Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>تنظیمات اتاق</Text>
          
          {/* Room Name */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>نام اتاق</Text>
            <TextInput
              style={styles.textInput}
              placeholder="مثال: شب فیلم با دوستان"
              placeholderTextColor="#9CA3AF"
              value={roomName}
              onChangeText={setRoomName}
              textAlign="right"
            />
          </View>

          {/* Room Code */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>کد اتاق</Text>
            <View style={styles.codeContainer}>
              <Pressable style={styles.copyButton} onPress={handleShare}>
                <IconSymbol name="square.and.arrow.up" size={18} color="#D4A574" />
              </Pressable>
              <Text style={styles.codeText}>{roomCode}</Text>
            </View>
          </View>

          {/* Privacy Toggle */}
          <View style={styles.toggleGroup}>
            <Pressable
              style={styles.toggleButton}
              onPress={() => setIsPrivate(!isPrivate)}
            >
              <View style={[styles.toggle, isPrivate && styles.toggleActive]}>
                <View style={[styles.toggleThumb, isPrivate && styles.toggleThumbActive]} />
              </View>
            </Pressable>
            <View style={styles.toggleInfo}>
              <Text style={styles.toggleLabel}>اتاق خصوصی</Text>
              <Text style={styles.toggleDesc}>
                فقط با کد اتاق می‌توان وارد شد
              </Text>
            </View>
          </View>

          {/* Voice Chat Toggle */}
          <View style={styles.toggleGroup}>
            <Pressable
              style={styles.toggleButton}
              onPress={() => setEnableVoiceChat(!enableVoiceChat)}
            >
              <View style={[styles.toggle, enableVoiceChat && styles.toggleActive]}>
                <View style={[styles.toggleThumb, enableVoiceChat && styles.toggleThumbActive]} />
              </View>
            </Pressable>
            <View style={styles.toggleInfo}>
              <Text style={styles.toggleLabel}>چت صوتی</Text>
              <Text style={styles.toggleDesc}>
                امکان صحبت کردن با شرکت‌کنندگان
              </Text>
            </View>
          </View>

          {/* Max Participants */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>حداکثر شرکت‌کنندگان</Text>
            <View style={styles.participantsSelector}>
              {[2, 4, 6, 8].map((num) => (
                <Pressable
                  key={num}
                  style={[
                    styles.participantOption,
                    maxParticipants === num && styles.participantOptionActive,
                  ]}
                  onPress={() => setMaxParticipants(num)}
                >
                  <Text
                    style={[
                      styles.participantOptionText,
                      maxParticipants === num && styles.participantOptionTextActive,
                    ]}
                  >
                    {num}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>

        {/* Invite Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>دعوت دوستان</Text>
          <Pressable style={styles.inviteCard} onPress={handleShare}>
            <IconSymbol name="link" size={24} color="#D4A574" />
            <View style={styles.inviteInfo}>
              <Text style={styles.inviteTitle}>اشتراک‌گذاری لینک</Text>
              <Text style={styles.inviteDesc}>
                لینک اتاق را با دوستان خود به اشتراک بگذارید
              </Text>
            </View>
            <IconSymbol name="chevron.right" size={20} color="#9CA3AF" />
          </Pressable>
        </View>

        {/* Create Button */}
        <View style={styles.buttonContainer}>
          <Pressable style={styles.createButton} onPress={handleCreateRoom}>
            <Text style={styles.createButtonText}>شروع تماشا</Text>
            <IconSymbol name="play.fill" size={20} color="#0D0D0D" />
          </Pressable>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#1A1A1A",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
  placeholder: {
    width: 40,
  },
  moviePreview: {
    flexDirection: "row",
    backgroundColor: "#1A1A1A",
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    marginTop: 8,
  },
  moviePoster: {
    width: 60,
    height: 85,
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
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "right",
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    color: "#9CA3AF",
    fontSize: 14,
    textAlign: "right",
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: "#1A1A1A",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: "#FFFFFF",
    fontSize: 15,
  },
  codeContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  codeText: {
    flex: 1,
    color: "#D4A574",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "right",
    letterSpacing: 2,
  },
  copyButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: "#2D2D2D",
    justifyContent: "center",
    alignItems: "center",
  },
  toggleGroup: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    backgroundColor: "#1A1A1A",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  toggleInfo: {
    flex: 1,
    alignItems: "flex-end",
    marginRight: 12,
  },
  toggleLabel: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "500",
  },
  toggleDesc: {
    color: "#9CA3AF",
    fontSize: 12,
    marginTop: 2,
    textAlign: "right",
  },
  toggleButton: {
    padding: 4,
  },
  toggle: {
    width: 50,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#2D2D2D",
    justifyContent: "center",
    paddingHorizontal: 2,
  },
  toggleActive: {
    backgroundColor: "#D4A574",
  },
  toggleThumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#9CA3AF",
  },
  toggleThumbActive: {
    backgroundColor: "#FFFFFF",
    alignSelf: "flex-end",
  },
  participantsSelector: {
    flexDirection: "row",
    gap: 12,
  },
  participantOption: {
    flex: 1,
    backgroundColor: "#1A1A1A",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "transparent",
  },
  participantOptionActive: {
    borderColor: "#D4A574",
    backgroundColor: "#D4A57420",
  },
  participantOptionText: {
    color: "#9CA3AF",
    fontSize: 16,
    fontWeight: "600",
  },
  participantOptionTextActive: {
    color: "#D4A574",
  },
  inviteCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    borderRadius: 12,
    padding: 16,
  },
  inviteInfo: {
    flex: 1,
    paddingHorizontal: 12,
    alignItems: "flex-end",
  },
  inviteTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "500",
  },
  inviteDesc: {
    color: "#9CA3AF",
    fontSize: 12,
    marginTop: 2,
    textAlign: "right",
  },
  buttonContainer: {
    paddingHorizontal: 16,
    marginTop: 32,
  },
  createButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#D4A574",
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  createButtonText: {
    color: "#0D0D0D",
    fontSize: 18,
    fontWeight: "bold",
  },
  errorText: {
    color: "#FFFFFF",
    fontSize: 18,
    textAlign: "center",
    marginTop: 100,
  },
});
