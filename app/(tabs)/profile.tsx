import { useState } from "react";
import {
  ScrollView,
  Text,
  View,
  Pressable,
  StyleSheet,
  Switch,
} from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";

interface SettingItem {
  id: string;
  title: string;
  icon: string;
  type: "link" | "toggle" | "info";
  value?: string | boolean;
}

const SETTINGS: SettingItem[] = [
  { id: "quality", title: "کیفیت پخش", icon: "tv.fill", type: "link", value: "خودکار" },
  { id: "subtitle", title: "زیرنویس پیش‌فرض", icon: "captions.bubble.fill", type: "link", value: "فارسی" },
  { id: "notifications", title: "اعلان‌ها", icon: "bell.fill", type: "toggle", value: true },
  { id: "darkMode", title: "حالت تاریک", icon: "moon.fill", type: "toggle", value: true },
  { id: "download", title: "دانلود با وای‌فای", icon: "wifi", type: "toggle", value: true },
];

const MENU_ITEMS = [
  { id: "history", title: "تاریخچه تماشا", icon: "clock.fill" },
  { id: "downloads", title: "دانلودها", icon: "arrow.down.circle.fill" },
  { id: "support", title: "پشتیبانی", icon: "questionmark.circle.fill" },
  { id: "about", title: "درباره ما", icon: "info.circle.fill" },
  { id: "logout", title: "خروج از حساب", icon: "rectangle.portrait.and.arrow.right" },
];

export default function ProfileScreen() {
  const [settings, setSettings] = useState(SETTINGS);

  const handleToggle = (id: string) => {
    setSettings(
      settings.map((s) =>
        s.id === id ? { ...s, value: !s.value } : s
      )
    );
  };

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>پروفایل</Text>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <Pressable style={styles.editButton}>
            <IconSymbol name="gear" size={20} color="#D4A574" />
          </Pressable>
          <View style={styles.avatarContainer}>
            <IconSymbol name="person.fill" size={40} color="#D4A574" />
          </View>
          <Text style={styles.userName}>کاربر مهمان</Text>
          <Text style={styles.userEmail}>guest@aliomary.app</Text>
          <Pressable style={styles.upgradeButton}>
            <Text style={styles.upgradeButtonText}>ارتقا به اشتراک ویژه</Text>
          </Pressable>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>۱۲</Text>
            <Text style={styles.statLabel}>فیلم دیده شده</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>۴</Text>
            <Text style={styles.statLabel}>در لیست من</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>۸</Text>
            <Text style={styles.statLabel}>ساعت تماشا</Text>
          </View>
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>تنظیمات</Text>
          <View style={styles.settingsCard}>
            {settings.map((setting, index) => (
              <View key={setting.id}>
                <View style={styles.settingItem}>
                  {setting.type === "toggle" ? (
                    <Switch
                      value={setting.value as boolean}
                      onValueChange={() => handleToggle(setting.id)}
                      trackColor={{ false: "#2D2D2D", true: "#D4A574" }}
                      thumbColor="#FFFFFF"
                    />
                  ) : (
                    <View style={styles.settingValue}>
                      <IconSymbol name="chevron.right" size={16} color="#9CA3AF" />
                      <Text style={styles.settingValueText}>{setting.value as string}</Text>
                    </View>
                  )}
                  <View style={styles.settingInfo}>
                    <Text style={styles.settingTitle}>{setting.title}</Text>
                    <View style={styles.settingIcon}>
                      <IconSymbol name={setting.icon as any} size={20} color="#D4A574" />
                    </View>
                  </View>
                </View>
                {index < settings.length - 1 && <View style={styles.divider} />}
              </View>
            ))}
          </View>
        </View>

        {/* Menu */}
        <View style={styles.section}>
          <View style={styles.menuCard}>
            {MENU_ITEMS.map((item, index) => (
              <View key={item.id}>
                <Pressable style={styles.menuItem}>
                  <IconSymbol name="chevron.right" size={16} color="#9CA3AF" />
                  <View style={styles.menuInfo}>
                    <Text
                      style={[
                        styles.menuTitle,
                        item.id === "logout" && styles.menuTitleDanger,
                      ]}
                    >
                      {item.title}
                    </Text>
                    <View style={styles.menuIcon}>
                      <IconSymbol
                        name={item.icon as any}
                        size={20}
                        color={item.id === "logout" ? "#EF4444" : "#9CA3AF"}
                      />
                    </View>
                  </View>
                </Pressable>
                {index < MENU_ITEMS.length - 1 && <View style={styles.divider} />}
              </View>
            ))}
          </View>
        </View>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appName}>علی و ماری</Text>
          <Text style={styles.appVersion}>نسخه ۱.۰.۰</Text>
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
  profileCard: {
    backgroundColor: "#1A1A1A",
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    position: "relative",
  },
  editButton: {
    position: "absolute",
    top: 16,
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#2D2D2D",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#2D2D2D",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#D4A574",
  },
  userName: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 16,
  },
  userEmail: {
    color: "#9CA3AF",
    fontSize: 14,
    marginTop: 4,
  },
  upgradeButton: {
    backgroundColor: "#D4A574",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    marginTop: 16,
  },
  upgradeButtonText: {
    color: "#0D0D0D",
    fontSize: 14,
    fontWeight: "bold",
  },
  statsContainer: {
    flexDirection: "row",
    backgroundColor: "#1A1A1A",
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 16,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statValue: {
    color: "#D4A574",
    fontSize: 24,
    fontWeight: "bold",
  },
  statLabel: {
    color: "#9CA3AF",
    fontSize: 12,
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: "#2D2D2D",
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
    marginBottom: 12,
  },
  settingsCard: {
    backgroundColor: "#1A1A1A",
    borderRadius: 12,
    overflow: "hidden",
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  settingInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: "#2D2D2D",
    justifyContent: "center",
    alignItems: "center",
  },
  settingTitle: {
    color: "#FFFFFF",
    fontSize: 15,
  },
  settingValue: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  settingValueText: {
    color: "#9CA3AF",
    fontSize: 14,
  },
  divider: {
    height: 1,
    backgroundColor: "#2D2D2D",
    marginHorizontal: 16,
  },
  menuCard: {
    backgroundColor: "#1A1A1A",
    borderRadius: 12,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  menuInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: "#2D2D2D",
    justifyContent: "center",
    alignItems: "center",
  },
  menuTitle: {
    color: "#FFFFFF",
    fontSize: 15,
  },
  menuTitleDanger: {
    color: "#EF4444",
  },
  appInfo: {
    alignItems: "center",
    marginTop: 32,
  },
  appName: {
    color: "#D4A574",
    fontSize: 18,
    fontWeight: "bold",
  },
  appVersion: {
    color: "#9CA3AF",
    fontSize: 12,
    marginTop: 4,
  },
  bottomPadding: {
    height: 20,
  },
});
