// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolWeight, SymbolViewProps } from "expo-symbols";
import { ComponentProps } from "react";
import { OpaqueColorValue, type StyleProp, type TextStyle } from "react-native";

type IconMapping = Record<SymbolViewProps["name"], ComponentProps<typeof MaterialIcons>["name"]>;
type IconSymbolName = keyof typeof MAPPING;

/**
 * Add your SF Symbols to Material Icons mappings here.
 * - see Material Icons in the [Icons Directory](https://icons.expo.fyi).
 * - see SF Symbols in the [SF Symbols](https://developer.apple.com/sf-symbols/) app.
 */
const MAPPING = {
  "house.fill": "home",
  "paperplane.fill": "send",
  "chevron.left.forwardslash.chevron.right": "code",
  "chevron.right": "chevron-right",
  "magnifyingglass": "search",
  "heart.fill": "favorite",
  "person.fill": "person",
  "play.circle.fill": "play-circle-filled",
  "play.fill": "play-arrow",
  "pause.fill": "pause",
  "person.2.fill": "group",
  "bubble.left.fill": "chat",
  "mic.fill": "mic",
  "mic.slash.fill": "mic-off",
  "xmark": "close",
  "plus": "add",
  "star.fill": "star",
  "clock.fill": "schedule",
  "film.fill": "movie",
  "tv.fill": "tv",
  "gear": "settings",
  "arrow.left": "arrow-back",
  "square.and.arrow.up": "share",
  "bookmark.fill": "bookmark",
  "bookmark": "bookmark-border",
  "list.bullet": "list",
  "theatermasks.fill": "theater-comedy",
  "face.smiling": "sentiment-satisfied",
  "bolt.fill": "flash-on",
  "heart": "favorite-border",
  "waveform": "graphic-eq",
  "speaker.wave.2.fill": "volume-up",
  "speaker.slash.fill": "volume-off",
  "rectangle.expand.vertical": "fullscreen",
  "captions.bubble.fill": "subtitles",
  "link": "link",
} as IconMapping;

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android and web.
 * This ensures a consistent look across platforms, and optimal resource usage.
 * Icon `name`s are based on SF Symbols and require manual mapping to Material Icons.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}
