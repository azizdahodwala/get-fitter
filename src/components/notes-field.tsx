import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { Button, Text } from '@/components/ui';
import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/**
 * A note that starts as an "Add note" button and saves as you type. Stays
 * open once there is something in it.
 */
export function NotesField({
  value,
  onChange,
  title,
  label,
  placeholder,
}: {
  value: string | null;
  onChange: (text: string) => void;
  /** The button that opens an empty note. */
  title: string;
  label: string;
  placeholder: string;
}) {
  const theme = useTheme();
  const [text, setText] = useState(value ?? '');
  const [open, setOpen] = useState(!!value);

  if (!open) {
    return (
      <Button
        title={title}
        accessibilityLabel={label}
        icon="edit"
        kind="ghost"
        size="sm"
        style={styles.button}
        onPress={() => setOpen(true)}
      />
    );
  }

  return (
    <View style={{ gap: 4 }}>
      <Text variant="caption">NOTES</Text>
      <TextInput
        value={text}
        onChangeText={(t) => {
          setText(t);
          onChange(t);
        }}
        onBlur={() => !text.trim() && setOpen(false)}
        placeholder={placeholder}
        placeholderTextColor={theme.textSecondary}
        style={[styles.input, { color: theme.text, backgroundColor: theme.backgroundElement }]}
        // Only when the button was just tapped, not when opening a workout that has notes.
        autoFocus={!text}
        multiline
        scrollEnabled={false}
        accessibilityLabel={label}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  button: { alignSelf: 'flex-start', paddingHorizontal: 0 },
  input: {
    borderRadius: Radius.md,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    lineHeight: 22,
    minHeight: 64,
    textAlignVertical: 'top',
  },
});
