import { Redirect, Tabs } from 'expo-router';
import { ActivityIndicator, Text, View } from 'react-native';
import { useAuth } from '../../src/auth/AuthContext';
import { useLanguage } from '../../src/LanguageContext';
import { colors } from '../../src/theme';

export default function TabsLayout() {
  const { t } = useLanguage();
  const { user, isHydrated } = useAuth();

  if (!isHydrated) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }
  if (!user) return <Redirect href="/welcome" />;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { height: 68, paddingTop: 8, paddingBottom: 8 },
      }}
    >
      <Tabs.Screen name="home" options={{ title: t.home, tabBarIcon: () => <Text>⌂</Text> }} />
      <Tabs.Screen name="profile" options={{ title: t.profile, tabBarIcon: () => <Text>◉</Text> }} />
      <Tabs.Screen name="discover" options={{ title: t.discover, tabBarIcon: () => <Text>⌕</Text> }} />
      <Tabs.Screen name="challenge" options={{ title: t.challenge, tabBarIcon: () => <Text>◆</Text> }} />
      <Tabs.Screen name="settings" options={{ title: t.settings, tabBarIcon: () => <Text>⚙</Text> }} />
    </Tabs>
  );
}
