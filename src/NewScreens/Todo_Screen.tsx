import { useMemo } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DraggableTodoList } from '../components/DraggableTodoList';
import { useTodos } from '../hooks/useTodos';
import { useTheme, type Palette } from '../theme/theme';

export function TodoScreen() {
  const insets = useSafeAreaInsets();
  const { isDark, colors } = useTheme();
  const { todos, setTodos, status, reload } = useTodos();
  const screenStyles = useMemo(() => createScreenStyles(colors), [colors]);
  const headerStyle = useMemo(
    () => [screenStyles.header, { paddingTop: insets.top + 12 }],
    [insets.top, screenStyles.header],
  );

  return (
    <View style={screenStyles.screen}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <View style={headerStyle}>
        <Text style={screenStyles.title}>Todos</Text>
        <Text style={screenStyles.subtitle}>
          Hold a todo to drag. Serial numbers stay on their todo.
        </Text>
      </View>
      {status === 'loading' ? (
        <View style={styles.center}>
          <ActivityIndicator color={colors.serialText} />
        </View>
      ) : null}
      {status === 'error' ? (
        <View style={styles.center}>
          <Text style={screenStyles.error}>Could not load todos.</Text>
          <Pressable
            onPress={reload}
            style={screenStyles.retry}
            accessibilityRole="button"
          >
            <Text style={screenStyles.retryLabel}>Try again</Text>
          </Pressable>
        </View>
      ) : null}
      {status === 'ready' ? (
        <DraggableTodoList
          todos={todos}
          onReorder={setTodos}
          bottomInset={insets.bottom}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
});

function createScreenStyles(colors: Palette) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      paddingHorizontal: 20,
      paddingBottom: 12,
    },
    title: {
      color: colors.text,
      fontSize: 32,
      fontWeight: '700',
    },
    subtitle: {
      marginTop: 4,
      color: colors.muted,
      fontSize: 14,
      lineHeight: 20,
    },
    error: {
      color: colors.danger,
      fontSize: 16,
      textAlign: 'center',
    },
    retry: {
      marginTop: 16,
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 12,
      backgroundColor: colors.serialBackground,
    },
    retryLabel: {
      color: colors.serialText,
      fontSize: 15,
      fontWeight: '700',
    },
  });
}