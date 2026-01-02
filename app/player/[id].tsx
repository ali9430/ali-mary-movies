import { useState, useRef, useCallback } from "react";
import { useLocalSearchParams, router } from "expo-router";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Dimensions,
  StatusBar,
} from "react-native";
import { useVideoPlayer, VideoView } from "expo-video";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useKeepAwake } from "expo-keep-awake";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { getMovieById } from "@/data/movies";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

// Sample video URL for demo
const SAMPLE_VIDEO = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

export default function PlayerScreen() {
  useKeepAwake();
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const movie = getMovieById(id || "1");
  
  const [showControls, setShowControls] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [showSubtitles, setShowSubtitles] = useState(true);
  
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

  const toggleMute = useCallback(() => {
    player.muted = !isMuted;
    setIsMuted(!isMuted);
  }, [isMuted, player]);

  const handleBack = () => {
    player.pause();
    router.back();
  };

  const handleWatchTogether = () => {
    player.pause();
    router.push({
      pathname: "/watch-together/[id]",
      params: { id: id || "1" },
    });
  };

  if (!movie) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>فیلم یافت نشد</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      
      <Pressable
        style={styles.videoContainer}
        onPress={() => setShowControls(!showControls)}
      >
        <VideoView
          player={player}
          style={styles.video}
          contentFit="contain"
          nativeControls={false}
        />

        {/* Controls Overlay */}
        {showControls && (
          <View style={styles.controlsOverlay}>
            {/* Top Bar */}
            <View style={[styles.topBar, { paddingTop: insets.top + 8 }]}>
              <Pressable style={styles.watchTogetherBtn} onPress={handleWatchTogether}>
                <Text style={styles.watchTogetherText}>تماشای گروهی</Text>
              </Pressable>
              <View style={styles.topCenter}>
                <Pressable style={styles.iconBtn} onPress={() => {}}>
                  <IconSymbol name="square.and.arrow.up" size={22} color="#FFFFFF" />
                </Pressable>
                <Text style={styles.movieTitle}>{movie.title}</Text>
              </View>
              <Pressable style={styles.iconBtn} onPress={handleBack}>
                <IconSymbol name="arrow.left" size={24} color="#FFFFFF" />
              </Pressable>
            </View>

            {/* Center Play Button */}
            <View style={styles.centerControls}>
              <Pressable style={styles.playPauseBtn} onPress={togglePlayPause}>
                <IconSymbol
                  name={isPlaying ? "pause.fill" : "play.fill"}
                  size={40}
                  color="#FFFFFF"
                />
              </Pressable>
            </View>

            {/* Bottom Bar */}
            <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 8 }]}>
              {/* Progress Bar */}
              <View style={styles.progressContainer}>
                <Text style={styles.timeText}>۱:۳۰:۲۵</Text>
                <View style={styles.progressBar}>
                  <View style={styles.progressFill} />
                  <View style={styles.progressThumb} />
                </View>
                <Text style={styles.timeText}>۰:۰۰</Text>
              </View>

              {/* Bottom Controls */}
              <View style={styles.bottomControls}>
                <View style={styles.leftControls}>
                  <Pressable style={styles.smallIconBtn} onPress={() => {}}>
                    <IconSymbol name="rectangle.expand.vertical" size={20} color="#FFFFFF" />
                  </Pressable>
                  <Pressable style={styles.smallIconBtn} onPress={() => {}}>
                    <IconSymbol name="waveform" size={20} color="#FFFFFF" />
                  </Pressable>
                </View>
                <View style={styles.rightControls}>
                  <Pressable
                    style={[styles.controlBtn, showSubtitles && styles.controlBtnActive]}
                    onPress={() => setShowSubtitles(!showSubtitles)}
                  >
                    <Text style={styles.controlBtnText}>زیرنویس</Text>
                  </Pressable>
                  <Pressable style={styles.controlBtn} onPress={() => {}}>
                    <Text style={styles.controlBtnText}>کیفیت</Text>
                  </Pressable>
                  <Pressable style={styles.smallIconBtn} onPress={toggleMute}>
                    <IconSymbol
                      name={isMuted ? "speaker.slash.fill" : "speaker.wave.2.fill"}
                      size={20}
                      color="#FFFFFF"
                    />
                  </Pressable>
                  <View style={styles.volumeSlider}>
                    <View style={styles.volumeFill} />
                  </View>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* Subtitles */}
        {showSubtitles && (
          <View style={[styles.subtitleContainer, { bottom: insets.bottom + 100 }]}>
            <Text style={styles.subtitleText}>من باید بروم</Text>
          </View>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  videoContainer: {
    flex: 1,
  },
  video: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  controlsOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "space-between",
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  topCenter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  movieTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  watchTogetherBtn: {
    backgroundColor: "#D4A574",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  watchTogetherText: {
    color: "#0D0D0D",
    fontSize: 14,
    fontWeight: "600",
  },
  centerControls: {
    alignItems: "center",
    justifyContent: "center",
  },
  playPauseBtn: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  bottomBar: {
    paddingHorizontal: 16,
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 2,
    flexDirection: "row",
    alignItems: "center",
  },
  progressFill: {
    width: "30%",
    height: "100%",
    backgroundColor: "#D4A574",
    borderRadius: 2,
  },
  progressThumb: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#D4A574",
    marginLeft: -6,
  },
  timeText: {
    color: "#FFFFFF",
    fontSize: 12,
  },
  bottomControls: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
  },
  leftControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  rightControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  smallIconBtn: {
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
  },
  controlBtn: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  controlBtnActive: {
    backgroundColor: "#D4A574",
  },
  controlBtnText: {
    color: "#FFFFFF",
    fontSize: 12,
  },
  volumeSlider: {
    width: 60,
    height: 4,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 2,
  },
  volumeFill: {
    width: "70%",
    height: "100%",
    backgroundColor: "#D4A574",
    borderRadius: 2,
  },
  subtitleContainer: {
    position: "absolute",
    left: 20,
    right: 20,
    alignItems: "center",
  },
  subtitleText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "500",
    backgroundColor: "rgba(0,0,0,0.7)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    textAlign: "center",
  },
  errorText: {
    color: "#FFFFFF",
    fontSize: 18,
    textAlign: "center",
    marginTop: 100,
  },
});
