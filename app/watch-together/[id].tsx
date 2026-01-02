import { useState, useCallback } from "react";
import { useLocalSearchParams, router } from "expo-router";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Dimensions,
  TextInput,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from "react-native";
import { Image } from "expo-image";
import { useVideoPlayer, VideoView } from "expo-video";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useKeepAwake } from "expo-keep-awake";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { getMovieById } from "@/data/movies";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

const SAMPLE_VIDEO = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

interface Participant {
  id: string;
  name: string;
  avatar: string;
  isSpeaking: boolean;
}

interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  time: string;
}

const MOCK_PARTICIPANTS: Participant[] = [
  { id: "1", name: "علی", avatar: "", isSpeaking: true },
  { id: "2", name: "ماری", avatar: "", isSpeaking: false },
  { id: "3", name: "سارا", avatar: "", isSpeaking: true },
  { id: "4", name: "رضا", avatar: "", isSpeaking: false },
];

const MOCK_MESSAGES: ChatMessage[] = [
  { id: "1", sender: "علی", text: "چه صحنه عالی! 👍", time: "۱۴:۲۳" },
  { id: "2", sender: "ماری", text: "واقعا؟", time: "۱۴:۱۴" },
  { id: "3", sender: "سارا", text: "من که عاشق این فیلمم", time: "۱۴:۳۰" },
];

export default function WatchTogetherScreen() {
  useKeepAwake();
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const movie = getMovieById(id || "1");
  
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMicOn, setIsMicOn] = useState(false);
  const [messageText, setMessageText] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(MOCK_MESSAGES);
  
  const player = useVideoPlayer(SAMPLE_VIDEO, (player) => {
    player.loop = false;
    player.play();
  });

  const togglePlayPause = useCallback(() => {
    if (isPlaying) {
      player.pause();
    } else {
      player.play();
    }
    setIsPlaying(!isPlaying);
  }, [isPlaying, player]);

  const handleSendMessage = () => {
    if (!messageText.trim()) return;
    
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: "شما",
      text: messageText,
      time: "۱۴:۳۵",
    };
    setMessages([...messages, newMessage]);
    setMessageText("");
  };

  const handleBack = () => {
    player.pause();
    router.back();
  };

  if (!movie) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>فیلم یافت نشد</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StatusBar barStyle="light-content" />
      
      {/* Video Player Section */}
      <View style={[styles.videoSection, { paddingTop: insets.top }]}>
        <Pressable style={styles.videoContainer} onPress={togglePlayPause}>
          <VideoView
            player={player}
            style={styles.video}
            contentFit="contain"
            nativeControls={false}
          />
          {!isPlaying && (
            <View style={styles.playOverlay}>
              <IconSymbol name="play.fill" size={40} color="#FFFFFF" />
            </View>
          )}
        </Pressable>
        
        {/* Video Controls */}
        <View style={styles.videoControls}>
          <View style={styles.progressBar}>
            <View style={styles.progressFill} />
          </View>
          <View style={styles.controlsRow}>
            <Pressable style={styles.iconBtn} onPress={() => {}}>
              <IconSymbol name="rectangle.expand.vertical" size={20} color="#FFFFFF" />
            </Pressable>
            <View style={styles.timeContainer}>
              <Text style={styles.timeText}>۱:۳۰:۲۵ / ۰:۰۰</Text>
            </View>
            <Pressable style={styles.iconBtn} onPress={() => {}}>
              <IconSymbol name="speaker.wave.2.fill" size={20} color="#FFFFFF" />
            </Pressable>
          </View>
        </View>
        
        {/* Back Button */}
        <Pressable style={styles.backButton} onPress={handleBack}>
          <IconSymbol name="arrow.left" size={24} color="#FFFFFF" />
        </Pressable>
      </View>

      {/* Watch Together Section */}
      <View style={styles.watchTogetherSection}>
        <Text style={styles.sectionTitle}>تماشای گروهی</Text>
        
        {/* Participants */}
        <View style={styles.participantsRow}>
          {MOCK_PARTICIPANTS.map((participant) => (
            <View key={participant.id} style={styles.participantItem}>
              <View style={styles.avatarContainer}>
                <IconSymbol name="person.fill" size={24} color="#D4A574" />
                {participant.isSpeaking && (
                  <View style={styles.speakingIndicator}>
                    <IconSymbol name="waveform" size={12} color="#22C55E" />
                  </View>
                )}
              </View>
              <Text style={styles.participantName}>{participant.name}</Text>
            </View>
          ))}
        </View>

        {/* Chat Section */}
        <View style={styles.chatSection}>
          <Text style={styles.chatTitle}>Live chat</Text>
          
          <FlatList
            data={messages}
            keyExtractor={(item) => item.id}
            style={styles.messagesList}
            renderItem={({ item }) => (
              <View style={styles.messageItem}>
                <View style={styles.messageBubble}>
                  <Text style={styles.messageText}>{item.text}</Text>
                </View>
                <View style={styles.messageInfo}>
                  <Text style={styles.messageSender}>{item.sender}</Text>
                  <Text style={styles.messageTime}>{item.time}</Text>
                </View>
              </View>
            )}
          />
        </View>

        {/* Message Input */}
        <View style={[styles.inputContainer, { paddingBottom: insets.bottom + 8 }]}>
          <Pressable
            style={[styles.micButton, isMicOn && styles.micButtonActive]}
            onPress={() => setIsMicOn(!isMicOn)}
          >
            <IconSymbol
              name={isMicOn ? "mic.fill" : "mic.slash.fill"}
              size={20}
              color={isMicOn ? "#FFFFFF" : "#9CA3AF"}
            />
          </Pressable>
          <TextInput
            style={styles.messageInput}
            placeholder="پیام بنویسید..."
            placeholderTextColor="#9CA3AF"
            value={messageText}
            onChangeText={setMessageText}
            textAlign="right"
            onSubmitEditing={handleSendMessage}
            returnKeyType="send"
          />
          <Pressable style={styles.sendButton} onPress={handleSendMessage}>
            <IconSymbol name="paperplane.fill" size={20} color="#D4A574" />
          </Pressable>
        </View>

        {/* Invite Button */}
        <Pressable style={styles.inviteButton}>
          <IconSymbol name="link" size={18} color="#0D0D0D" />
          <Text style={styles.inviteButtonText}>دعوت دوستان</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0D0D",
  },
  videoSection: {
    backgroundColor: "#000000",
  },
  videoContainer: {
    width: SCREEN_WIDTH,
    height: 220,
    position: "relative",
  },
  video: {
    width: "100%",
    height: "100%",
  },
  playOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  videoControls: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#000000",
  },
  progressBar: {
    height: 3,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 2,
  },
  progressFill: {
    width: "30%",
    height: "100%",
    backgroundColor: "#D4A574",
    borderRadius: 2,
  },
  controlsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
  },
  iconBtn: {
    padding: 8,
  },
  timeContainer: {
    flex: 1,
    alignItems: "center",
  },
  timeText: {
    color: "#FFFFFF",
    fontSize: 12,
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  watchTogetherSection: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
  },
  participantsRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 24,
    marginBottom: 20,
  },
  participantItem: {
    alignItems: "center",
  },
  avatarContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#1A1A1A",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#2D2D2D",
    position: "relative",
  },
  speakingIndicator: {
    position: "absolute",
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#1A1A1A",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#22C55E",
  },
  participantName: {
    color: "#FFFFFF",
    fontSize: 12,
    marginTop: 6,
  },
  chatSection: {
    flex: 1,
    backgroundColor: "#1A1A1A",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  chatTitle: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 12,
  },
  messagesList: {
    flex: 1,
  },
  messageItem: {
    marginBottom: 12,
    alignItems: "flex-end",
  },
  messageBubble: {
    backgroundColor: "#2D2D2D",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderTopRightRadius: 4,
    maxWidth: "80%",
  },
  messageText: {
    color: "#FFFFFF",
    fontSize: 14,
    textAlign: "right",
  },
  messageInfo: {
    flexDirection: "row",
    gap: 8,
    marginTop: 4,
  },
  messageSender: {
    color: "#D4A574",
    fontSize: 11,
  },
  messageTime: {
    color: "#9CA3AF",
    fontSize: 11,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  micButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#1A1A1A",
    justifyContent: "center",
    alignItems: "center",
  },
  micButtonActive: {
    backgroundColor: "#22C55E",
  },
  messageInput: {
    flex: 1,
    height: 44,
    backgroundColor: "#1A1A1A",
    borderRadius: 22,
    paddingHorizontal: 16,
    color: "#FFFFFF",
    fontSize: 14,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#1A1A1A",
    justifyContent: "center",
    alignItems: "center",
  },
  inviteButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#D4A574",
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
    marginBottom: 8,
  },
  inviteButtonText: {
    color: "#0D0D0D",
    fontSize: 16,
    fontWeight: "bold",
  },
  errorText: {
    color: "#FFFFFF",
    fontSize: 18,
    textAlign: "center",
    marginTop: 100,
  },
});
