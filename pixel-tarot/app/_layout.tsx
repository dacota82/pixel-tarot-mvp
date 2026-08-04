import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { colors } from '../src/constants/theme';
import { ReadingDraftProvider } from '../src/store/ReadingDraftContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ReadingDraftProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.primary,
            headerTitleStyle: { fontWeight: '600' },
            headerShadowVisible: false,
            contentStyle: { backgroundColor: colors.background },
            animation: 'fade',
          }}
        >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen
          name="onboarding"
          options={{ headerShown: false, gestureEnabled: false }}
        />
        <Stack.Screen name="question" options={{ title: '질문 선택' }} />
        <Stack.Screen
          name="draw"
          options={{
            title: '카드 뽑기',
            headerShown: false,
            contentStyle: { backgroundColor: colors.primary },
          }}
        />
        <Stack.Screen name="confirm" options={{ title: '카드 확인' }} />
        <Stack.Screen name="result" options={{ title: '오늘의 리딩' }} />
        <Stack.Screen name="readings/index" options={{ title: '내 리딩 기록' }} />
        <Stack.Screen name="readings/[id]" options={{ title: '리딩 상세' }} />
        </Stack>
      </ReadingDraftProvider>
    </SafeAreaProvider>
  );
}
