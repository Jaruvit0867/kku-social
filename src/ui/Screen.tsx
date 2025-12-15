import React, { PropsWithChildren } from 'react';
import { View, Text, Pressable, StatusBar } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { palette, spacing } from './theme';
import { Ionicons } from '@expo/vector-icons';

import { LinearGradient } from 'expo-linear-gradient';

export function Screen({ children }: PropsWithChildren) {
  return (
    <LinearGradient
      colors={[palette.bg, '#0f172a']} // Deep space to slightly lighter
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ flex: 1 }}
    >
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ flex: 1, paddingHorizontal: spacing(2.5) }}>
          {children}
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

export function Header({
  title,
  back,
}: {
  title: string;
  back?: boolean;
}) {
  const router = useRouter();

  return (
    <View
      style={{
        marginTop: spacing(1),
        marginBottom: spacing(3),
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing(1.5),
      }}
    >
      {back ? (
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => ({
            backgroundColor: pressed ? palette.card2 : palette.card,
            padding: spacing(1.2),
            borderRadius: 14,
          })}
        >
          <Ionicons name="arrow-back" size={24} color={palette.text} />
        </Pressable>
      ) : null}
      <Text style={{ color: palette.text, fontSize: 28, fontWeight: '800', letterSpacing: -0.5 }}>
        {title}
      </Text>
    </View>
  );
}
