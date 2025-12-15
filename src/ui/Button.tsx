import React from 'react';
import { Pressable, Text, ActivityIndicator, ViewStyle, Animated } from 'react-native';
import { palette, radius, spacing } from './theme';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';

export default function Button({
  title,
  onPress,
  loading,
  variant = 'primary',
  style,
  icon,
}: {
  title: string;
  onPress?: () => void;
  loading?: boolean;
  variant?: ButtonVariant;
  style?: ViewStyle;
  icon?: React.ReactNode;
}) {
  const getBackgroundColor = (pressed: boolean) => {
    if (variant === 'primary') return pressed ? palette.primary600 : palette.primary;
    if (variant === 'danger') return pressed ? '#dc2626' : palette.danger;
    if (variant === 'secondary') return pressed ? palette.card2 : palette.card;
    if (variant === 'ghost') return pressed ? 'rgba(255,255,255,0.1)' : 'transparent';
    return 'transparent';
  };

  const getTextColor = () => {
    if (variant === 'outline') return palette.primary;
    if (variant === 'ghost') return palette.sub;
    return 'white';
  };

  const getBorder = () => {
    if (variant === 'outline') return { borderWidth: 1, borderColor: palette.primary };
    return {};
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      style={({ pressed }) => [
        {
          backgroundColor: getBackgroundColor(pressed),
          paddingVertical: spacing(1.75), // Taller buttons
          paddingHorizontal: spacing(3),
          borderRadius: radius.md, // More rounded (16px)
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          gap: spacing(1),
          opacity: loading ? 0.7 : 1,
        },
        getBorder(),
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} />
      ) : (
        <>
          {icon}
          <Text
            style={{
              color: getTextColor(),
              fontWeight: '600',
              fontSize: 16,
              letterSpacing: 0.5,
            }}
          >
            {title}
          </Text>
        </>
      )}
    </Pressable>
  );
}
