import React from 'react';
import {
  GestureResponderEvent,
  StyleProp,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { Text } from 'react-native-paper';
import { Radius, Typography, useAppTheme } from '../../theme';

type Density = 'regular' | 'small' | 'medium' | 'high';

interface SegmentButton {
  value: string;
  label: string;
  accessibilityLabel?: string;
  disabled?: boolean;
  onPress?: (event: GestureResponderEvent) => void;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  testID?: string;
}

interface Props {
  value: string;
  onValueChange: (value: string) => void;
  buttons: SegmentButton[];
  density?: Density;
  style?: StyleProp<ViewStyle>;
}

const HEIGHT_BY_DENSITY: Record<Density, number> = {
  regular: 48,
  small: 44,
  medium: 40,
  high: 36,
};

export default function ThemedSegmentedButtons({
  value,
  onValueChange,
  buttons,
  density = 'regular',
  style,
}: Props) {
  const { accentPalette, colors } = useAppTheme();

  return (
    <View style={[styles.container, { borderColor: colors.border }, style]}>
      {buttons.map((button, index) => {
        const selected = value === button.value;

        return (
          <TouchableOpacity
            key={button.value}
            accessibilityLabel={button.accessibilityLabel ?? button.label.replace(/\s+/g, ' ')}
            accessibilityRole="button"
            accessibilityState={{ disabled: button.disabled, selected }}
            activeOpacity={0.78}
            disabled={button.disabled}
            onPress={(event) => {
              button.onPress?.(event);
              onValueChange(button.value);
            }}
            style={[
              styles.segment,
              {
                backgroundColor: selected ? accentPalette.main : 'transparent',
                borderRightColor: colors.border,
                minHeight: HEIGHT_BY_DENSITY[density],
              },
              index < buttons.length - 1 && styles.segmentDivider,
              button.disabled && styles.disabled,
              button.style,
            ]}
            testID={button.testID}
          >
            <Text
              adjustsFontSizeToFit
              minimumFontScale={0.78}
              numberOfLines={2}
              style={[
                styles.label,
                { color: selected ? '#FFFFFF' : colors.textPrimary },
                button.labelStyle,
              ]}
            >
              {button.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: Radius.default,
    borderWidth: 1,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  segment: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    minWidth: 0,
    paddingHorizontal: 4,
  },
  segmentDivider: {
    borderRightWidth: 1,
  },
  disabled: {
    opacity: 0.45,
  },
  label: {
    ...Typography.labelMd,
    textAlign: 'center',
  },
});
