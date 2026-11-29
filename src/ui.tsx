import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import type { ComponentProps, PropsWithChildren, ReactNode } from 'react';
import {
  Image, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView,
  StyleSheet, Text, View, type TextProps, type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const colors = {
  canvas: '#F7F9FB',
  white: '#FFFFFF',
  ink: '#191C1E',
  muted: '#52615E',
  line: '#E5EBEA',
  neutral: '#EDF1F1',
  teal: '#005C55',
  tealLight: '#A0F0E7',
  tealMist: '#E2F7F3',
  mint: '#BDF7DE',
  orange: '#FF6426',
  orangeDark: '#933407',
  orangeMist: '#FFF0E7',
  danger: '#A52A30',
};

export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  heading: 'Manrope_700Bold',
  display: 'Manrope_800ExtraBold',
};

export const common = StyleSheet.create({
  width: { width: '100%', maxWidth: 620, alignSelf: 'center' },
  body: { paddingHorizontal: 20, paddingTop: 22, paddingBottom: 26, gap: 16 },
  card: { backgroundColor: colors.white, borderRadius: 22, borderWidth: 1, borderColor: colors.line },
  row: { flexDirection: 'row', alignItems: 'center' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
});

export function Copy({ style, ...props }: TextProps) {
  return <Text {...props} style={[styles.copy, style]} />;
}

export function Title({ style, ...props }: TextProps) {
  return <Text accessibilityRole="header" {...props} style={[styles.title, style]} />;
}

export function SectionTitle({ style, ...props }: TextProps) {
  return <Text accessibilityRole="header" {...props} style={[styles.sectionTitle, style]} />;
}

export function Label({ style, ...props }: TextProps) {
  return <Text {...props} style={[styles.label, style]} />;
}

export type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

export function Icon({ name, size = 21, color = colors.teal }: { name: IconName; size?: number; color?: string }) {
  return <MaterialCommunityIcons name={name} size={size} color={color} aria-hidden accessibilityElementsHidden importantForAccessibility="no" />;
}

export function BrandMark({ size, radius }: { size: number; radius: number }) {
  return (
    <Image
      source={require('../assets/limitlessfast.png')}
      style={{ width: size, height: size, borderRadius: radius, backgroundColor: '#06182C' }}
      accessibilityIgnoresInvertColors
    />
  );
}

export function Action({
  children, onPress, icon, kind = 'teal', disabled, compact, style, accessibilityLabel = children,
}: {
  children: string;
  onPress: () => void;
  icon?: IconName;
  kind?: 'teal' | 'orange' | 'secondary' | 'tint' | 'danger';
  disabled?: boolean;
  compact?: boolean;
  style?: ViewStyle;
  accessibilityLabel?: string;
}) {
  const palette = {
    teal: { background: colors.teal, foreground: colors.white },
    orange: { background: colors.orange, foreground: '#251104' },
    secondary: { background: colors.neutral, foreground: colors.ink },
    tint: { background: colors.tealLight, foreground: '#003D38' },
    danger: { background: '#FBEAEC', foreground: colors.danger },
  }[kind];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: !!disabled }}
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.action, compact && styles.compact, { backgroundColor: palette.background },
        kind === 'orange' && styles.orangeShadow, style, (disabled || pressed) && styles.dimmed,
      ]}
    >
      <Copy style={[styles.actionText, { color: palette.foreground }]}>{children}</Copy>
      {icon && <Icon name={icon} size={compact ? 15 : 19} color={palette.foreground} />}
    </Pressable>
  );
}

export function IconButton({ icon, label, onPress, disabled }: {
  icon: IconName; label: string; onPress: () => void; disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled: !!disabled }}
      onPress={onPress} disabled={disabled} hitSlop={5}
      style={({ pressed }) => [styles.iconButton, (pressed || disabled) && styles.dimmed]}
    >
      <Icon name={icon} size={20} color={colors.ink} />
    </Pressable>
  );
}

export function Sheet({ title, subtitle, onClose, children, busy, footer }: PropsWithChildren<{
  title: string; subtitle?: string; onClose: () => void; busy?: boolean; footer?: ReactNode;
}>) {
  const dismiss = () => { if (!busy) onClose(); };
  return (
    <Modal transparent animationType="slide" onRequestClose={dismiss}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.modalRoot}>
        <Pressable style={[StyleSheet.absoluteFill, styles.scrim]} onPress={dismiss} accessible={false} />
        <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.sheet} accessibilityViewIsModal>
          <View style={styles.handle} />
          <View style={styles.sheetHeader}>
            <View style={styles.sheetTitle}>
              <SectionTitle style={{ fontSize: 22 }}>{title}</SectionTitle>
              {!!subtitle && <Copy style={{ marginTop: 3 }}>{subtitle}</Copy>}
            </View>
            <IconButton icon="close" label="Close" onPress={dismiss} disabled={busy} />
          </View>
          <ScrollView
            keyboardShouldPersistTaps="handled" style={styles.sheetScroll}
            contentContainerStyle={styles.sheetContent} showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
          {footer && <View style={styles.sheetFooter}>{footer}</View>}
        </SafeAreaView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

export function SaveError() {
  return (
    <Copy accessibilityRole="alert" style={styles.error}>
      Couldn’t save on this device. Please try again.
    </Copy>
  );
}

const styles = StyleSheet.create({
  copy: { color: colors.muted, fontFamily: fonts.regular, fontSize: 14, lineHeight: 21 },
  title: { color: colors.ink, fontFamily: fonts.display, fontSize: 30, lineHeight: 38, letterSpacing: -0.9 },
  sectionTitle: { color: colors.ink, fontFamily: fonts.heading, fontSize: 18, lineHeight: 24, letterSpacing: -0.35 },
  label: { color: colors.teal, fontFamily: fonts.semibold, fontSize: 11, lineHeight: 15, letterSpacing: 0.7 },
  action: {
    minHeight: 52, paddingHorizontal: 17, paddingVertical: 9, borderRadius: 100,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
  },
  compact: { minHeight: 42, paddingHorizontal: 13, gap: 4 },
  actionText: { fontFamily: fonts.semibold, textAlign: 'center', flexShrink: 1 },
  orangeShadow: { boxShadow: '0px 5px 14px rgba(234, 88, 12, 0.22)' },
  dimmed: { opacity: 0.56 },
  modalRoot: { flex: 1, justifyContent: 'flex-end' },
  scrim: { backgroundColor: '#10252280' },
  sheet: {
    width: '100%', maxWidth: 620, maxHeight: '90%', alignSelf: 'center', flexShrink: 1,
    backgroundColor: colors.white, borderTopLeftRadius: 29, borderTopRightRadius: 29, paddingHorizontal: 20,
  },
  handle: { height: 4, width: 32, backgroundColor: colors.line, borderRadius: 2, alignSelf: 'center', marginTop: 9 },
  sheetHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingTop: 13, paddingBottom: 14 },
  sheetTitle: { flex: 1 },
  sheetScroll: { flexGrow: 0, flexShrink: 1 },
  sheetContent: { gap: 14, paddingBottom: 18 },
  sheetFooter: { paddingTop: 4, paddingBottom: 14, gap: 8 },
  iconButton: { width: 38, height: 38, borderRadius: 19, backgroundColor: colors.neutral, alignItems: 'center', justifyContent: 'center' },
  error: { color: colors.danger, fontFamily: fonts.medium, textAlign: 'center' },
});
