import React, { useState } from 'react';
import { TextInput, TextInputProps, View, StyleSheet } from 'react-native';
import { palette, radius, spacing } from './theme';

export default function Input(props: TextInputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <TextInput
      placeholderTextColor={palette.sub}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={[
        styles.input,
        focused && styles.focused,
        props.multiline && {
          minHeight: 100,
          textAlignVertical: 'top', // Critical for Android multiline
          paddingTop: spacing(1.75) // Ensure top padding matches sides
        },
        props.style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: palette.card,
    color: palette.text,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: 'transparent',
    paddingHorizontal: spacing(2),
    paddingVertical: spacing(1.75),
    fontSize: 16,
  },
  focused: {
    borderColor: palette.primary,
    backgroundColor: palette.card2,
  },
});
