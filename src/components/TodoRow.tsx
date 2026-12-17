import { memo, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { useTheme, type Palette } from '../theme/theme';
import type { Todo } from '../types/todo';
import { applyTranslation, TODO_ROW_HEIGHT, useDragState } from './dragModel';;

type TodoRowProps = {
  item: Todo;
  index: number;
};

function Grip({ color }: { color: string }) {
  return (
    <View style={styles.grip}>
      <View style={[styles.gripLine, { backgroundColor: color }]} />
      <View style={[styles.gripLine, { backgroundColor: color }]} />
      <View style={[styles.gripLine, { backgroundColor: color }]} />
    </View>
  );
}

function TodoItemRow({ item, index }: TodoRowProps) {
  const { colors } = useTheme();
  const rowStyles = useMemo(() => createRowStyles(colors), [colors]);
  const {
    positions,
    activeId,
    slack,
    scrollY,
    scrollAtStart,
    touchTranslation,
    startIndex,
    itemCount,
    listTop,
    fingerY,
    originalPositions,
    onDragStart,
    onDragFinish,
  } = useDragState();
  const id = String(item.id);
  const didEnd = useSharedValue(false);
  const indexSV = useSharedValue(index);
  indexSV.value = index;
  const restingColor = colors.card;
  const activeColor = colors.cardActive;
  const restingBorder = colors.border;
  const activeBorder = colors.serialText;

  const motionStyle = useAnimatedStyle(() => {
    const slot = positions.value[id];
    const translateY =
      slot === undefined ? 0 : (slot - indexSV.value) * TODO_ROW_HEIGHT;
    const dragging = activeId.value === id;
    return {
      transform: [{ translateY: translateY + (dragging ? slack.value : 0) }],
      zIndex: dragging ? 20 : 0,
    };
  }, [id]);

  const cardStyle = useAnimatedStyle(() => {
    const dragging = activeId.value === id;
    return {
      backgroundColor: dragging ? activeColor : restingColor,
      borderColor: dragging ? activeBorder : restingBorder,
      shadowOpacity: dragging ? 0.2 : 0,
      elevation: dragging ? 12 : 0,
    };
  }, [id, activeColor, restingColor, activeBorder, restingBorder]);

  const gesture = useMemo(() => {
    const finishDrag = () => {
      'worklet';
      if (activeId.value !== id || didEnd.value) {
        return;
      }
      didEnd.value = true;
      applyTranslation(
        positions,
        activeId,
        slack,
        startIndex,
        itemCount,
        touchTranslation.value + (scrollY.value - scrollAtStart.value),
      );
      slack.value = 0;
      const snapshot = positions.value;
      activeId.value = null;
      runOnJS(onDragFinish)(snapshot);
    };

    return Gesture.Pan()
        .maxPointers(1)
        .minDistance(0)
        .activateAfterLongPress(220)
        .shouldCancelWhenOutside(false)
        .onStart(() => {
          didEnd.value = false;
          activeId.value = id;
          startIndex.value = indexSV.value;
          scrollAtStart.value = scrollY.value;
          touchTranslation.value = 0;
          slack.value = 0;
          fingerY.value = -1;
          originalPositions.value = positions.value;
          runOnJS(onDragStart)();
        })
        .onUpdate(event => {
          if (didEnd.value) {
            return;
          }
          if (activeId.value !== id) {
            activeId.value = id;
          }
          touchTranslation.value = event.translationY;
          fingerY.value = event.absoluteY - listTop.value;
          applyTranslation(
            positions,
            activeId,
            slack,
            startIndex,
            itemCount,
            event.translationY + (scrollY.value - scrollAtStart.value),
          );
        })
        .onEnd(() => {
          finishDrag();
        })
        .onFinalize((_event, success) => {
          if (success) {
            return;
          }
          finishDrag();
        });
  }, [
    activeId,
    didEnd,
    fingerY,
    id,
    indexSV,
    itemCount,
    listTop,
    onDragFinish,
    onDragStart,
    originalPositions,
    positions,
    scrollAtStart,
    scrollY,
    slack,
    startIndex,
    touchTranslation,
  ]);

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.slot, motionStyle]}>
        <Animated.View
          style={[rowStyles.card, cardStyle]}
          accessibilityRole="button"
          accessibilityLabel={`Todo ${item.id}. ${item.todo}`}
          accessibilityHint="Hold and drag to reorder. The serial number stays the same."
        >
          <View
            style={rowStyles.serial}
            accessibilityLabel={`Serial ${item.id}`}
          >
            <Text style={rowStyles.serialText}>id{item.id}</Text>
          </View>
          <View style={styles.body}>
            <Text style={rowStyles.title} numberOfLines={2}>
              {item.todo}
            </Text>
            <Text style={item.completed ? rowStyles.done : rowStyles.open}>
              {item.completed ? 'completed' : 'completed'}
            </Text>
          </View>
          <Grip color={colors.grip} />
        </Animated.View>
      </Animated.View>
    </GestureDetector>
  );
}

export const TodoRow = memo(TodoItemRow);

const styles = StyleSheet.create({
  slot: {
    height: TODO_ROW_HEIGHT,
    paddingBottom: 10,
    paddingHorizontal: 16,
  },
  body: {
    flex: 1,
    justifyContent: 'center',
    marginRight: 8,
  },
  grip: {
    width: 18,
    height: 14,
    justifyContent: 'space-between',
    marginRight: 8,
  },
  gripLine: {
    height: 2,
    borderRadius: 1,
  },
});

function createRowStyles(colors: Palette) {
  return StyleSheet.create({
    card: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      paddingLeft: 12,
      borderRadius: 16,
      borderWidth: StyleSheet.hairlineWidth,
      shadowColor: '#000000',
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 6 },
    },
    serial: {
      width: 44,
      height: 44,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
      backgroundColor: colors.serialBackground,
    },
    serialText: {
      color: colors.serialText,
      fontSize: 16,
      fontWeight: '700',
      fontVariant: ['tabular-nums'],
    },
    title: {
      color: colors.text,
      fontSize: 16,
      lineHeight: 21,
      fontWeight: '600',
    },
    done: {
      marginTop: 4,
      color: '#000000',
      fontSize: 12,
      fontWeight: '600',
    },
    open: {
      marginTop: 4,
      color: '#000000',
      fontSize: 12,
      fontWeight: '600',
    },
  });
}