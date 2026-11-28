import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BebetehoTheme } from '@/constants/theme';

interface BebetehoButtonProps {
  label: string;
  onPress?: () => void;
  loading?: boolean;
  outlined?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  backgroundColor?: string;
  foregroundColor?: string;
  disabled?: boolean;
}

export function BebetehoButton({
  label,
  onPress,
  loading = false,
  outlined = false,
  icon,
  backgroundColor,
  foregroundColor,
  disabled = false,
}: BebetehoButtonProps) {
  const bg = backgroundColor ?? BebetehoTheme.primary;
  const fg = foregroundColor ?? '#FFFFFF';

  if (outlined) {
    return (
      <TouchableOpacity
        activeOpacity={0.75}
        onPress={onPress}
        disabled={loading || disabled}
        style={[
          styles.buttonBase,
          styles.outlinedButton,
          { borderColor: bg },
          disabled && styles.disabledOutlined,
        ]}>
        {loading ? (
          <ActivityIndicator size="small" color={bg} />
        ) : (
          <View style={styles.contentRow}>
            {icon && <Ionicons name={icon} size={20} color={bg} style={styles.iconStyle} />}
            <Text style={[styles.buttonText, { color: bg }]}>{label}</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={loading || disabled}
      style={[
        styles.buttonBase,
        styles.filledButton,
        { backgroundColor: bg },
        BebetehoTheme.buttonShadow,
        disabled && styles.disabledFilled,
      ]}>
      {loading ? (
        <ActivityIndicator size="small" color={fg} />
      ) : (
        <View style={styles.contentRow}>
          {icon && <Ionicons name={icon} size={20} color={fg} style={styles.iconStyle} />}
          <Text style={[styles.buttonText, { color: fg }]}>{label}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  buttonBase: {
    width: '100%',
    height: 56,
    borderRadius: BebetehoTheme.borderRadius.pill,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  filledButton: {
    elevation: 6,
  },
  outlinedButton: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
  },
  disabledFilled: {
    opacity: 0.55,
  },
  disabledOutlined: {
    opacity: 0.5,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconStyle: {
    marginRight: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});
