import React, { PropsWithChildren } from 'react';
import { View, ViewStyle } from 'react-native';
import { palette, radius, shadow, spacing } from './theme';

export default function Card({ children, style }: PropsWithChildren<{ style?: ViewStyle }>) {
  return (
    <View
      style={[
        {
          backgroundColor: palette.card,
          borderRadius: radius.lg, // 24px for cards
          padding: spacing(2.5),
          // No border, just shadow and contrast
        },
        shadow.card,
        style,
      ]}
    >
      {children}
    </View>
  );
}
