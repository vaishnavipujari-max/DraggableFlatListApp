import { useCallback, useMemo, useRef, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  View,
  type HostInstance,
  type LayoutChangeEvent,
  type ListRenderItemInfo,
} from 'react-native';
import Animated, {
  scrollTo,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useFrameCallback,
  useSharedValue,
} from 'react-native-reanimated';
import {
  autoScrollStep,
  DragContext,
  TODO_ROW_HEIGHT,
  type DragState,
} from './dragModel';
import { TodoRow } from './TodoRow';
import { useTheme, type Palette } from '../theme/theme';
import type { Todo } from '../types/todo';

type DraggableTodoListProps = {
  todos: Todo[];
  onReorder: (todos: Todo[]) => void;
  bottomInset: number;
};

function keyExtractor(item: Todo) {
  return String(item.id);
}

function getItemLayout(
  _data: ArrayLike<Todo> | null | undefined,
  index: number,
) {
  return {
    length: TODO_ROW_HEIGHT,
    offset: TODO_ROW_HEIGHT * index,
    index,
  };
}

function positionsFor(todos: readonly Todo[]) {
  const next: Record<string, number> = {};
  for (let index = 0; index < todos.length; index += 1) {
    next[String(todos[index].id)] = index;
  }
  return next;
}

export function DraggableTodoList({
  todos,
  onReorder,
  bottomInset,
}: DraggableTodoListProps) {
  const { colors } = useTheme();
  const listStyles = useMemo(() => createListStyles(colors), [colors]);
  const [scrollEnabled, setScrollEnabled] = useState(true);
  const listRef = useAnimatedRef<FlatList<Todo>>();
  const hostRef = useRef<HostInstance | null>(null);
  const positions = useSharedValue<Record<string, number>>({});
  const activeId = useSharedValue<string | null>(null);
  const slack = useSharedValue(0);
  const scrollY = useSharedValue(0);
  const scrollAtStart = useSharedValue(0);
  const touchTranslation = useSharedValue(0);
  const startIndex = useSharedValue(0);
  const itemCount = useSharedValue(todos.length);
  const listTop = useSharedValue(0);
  const fingerY = useSharedValue(-1);
  const originalPositions = useSharedValue<Record<string, number>>({});
  const containerHeight = useSharedValue(0);
  const contentHeight = useSharedValue(0);
  const todosRef = useRef(todos);
  const orderKey = todos.map(todo => todo.id).join('|');
  const orderKeyRef = useRef('');
  todosRef.current = todos;

  if (orderKeyRef.current !== orderKey) {
    orderKeyRef.current = orderKey;
    positions.value = positionsFor(todos);
  }
  itemCount.value = todos.length;
  contentHeight.value = todos.length * TODO_ROW_HEIGHT + bottomInset + 16;

  const scrollList = useCallback(
    (offset: number) => {
      'worklet';
      scrollTo(listRef, 0, offset, false);
    },
    [listRef],
  );

  const step = useCallback(() => {
    'worklet';
    autoScrollStep(
      activeId,
      fingerY,
      scrollY,
      scrollAtStart,
      touchTranslation,
      containerHeight,
      contentHeight,
      positions,
      slack,
      startIndex,
      itemCount,
      scrollList,
    );
  }, [
    activeId,
    containerHeight,
    contentHeight,
    fingerY,
    itemCount,
    positions,
    scrollAtStart,
    scrollList,
    scrollY,
    slack,
    startIndex,
    touchTranslation,
  ]);

  const autoScroll = useFrameCallback(step, false);

  const onDragStart = useCallback(() => {
    setScrollEnabled(false);
    hostRef.current?.measureInWindow((_x, y) => {
      listTop.value = y;
    });
    autoScroll.setActive(true);
  }, [autoScroll, listTop]);

  const onDragFinish = useCallback(
    (nextPositions: Record<string, number>) => {
      setScrollEnabled(true);
      autoScroll.setActive(false);
      const current = todosRef.current;
      const ordered = current.slice().sort((a, b) => {
        return nextPositions[String(a.id)] - nextPositions[String(b.id)];
      });
      const unchanged = ordered.every(
        (todo, index) => todo.id === current[index]?.id,
      );
      if (!unchanged) {
        onReorder(ordered);
      }
    },
    [autoScroll, onReorder],
  );

  const dragState = useMemo<DragState>(
    () => ({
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
      containerHeight,
      contentHeight,
      onDragStart,
      onDragFinish,
    }),
    [
      activeId,
      containerHeight,
      contentHeight,
      fingerY,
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
    ],
  );

  const onScroll = useAnimatedScrollHandler({
    onScroll: event => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const contentContainerStyle = useMemo(
    () => ({ paddingBottom: bottomInset + 16 }),
    [bottomInset],
  );

  const renderItem = useCallback(
    ({ item, index }: ListRenderItemInfo<Todo>) => (
      <TodoRow item={item} index={index} />
    ),
    [],
  );

  const onHostLayout = useCallback(
    (event: LayoutChangeEvent) => {
      containerHeight.value = event.nativeEvent.layout.height;
      const host = event.currentTarget;
      if (typeof host === 'number') {
        return;
      }
      hostRef.current = host;
      host.measureInWindow((_x: number, y: number) => {
        listTop.value = y;
      });
    },
    [containerHeight, listTop],
  );

  

  return (
    <DragContext.Provider value={dragState}>
      <View style={styles.container} onLayout={onHostLayout}>
        <Animated.FlatList
          ref={listRef}
          data={todos}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          getItemLayout={getItemLayout}
          onScroll={onScroll}
          scrollEventThrottle={16}
          contentContainerStyle={contentContainerStyle}
          style={styles.container}
          initialNumToRender={12}
          maxToRenderPerBatch={10}
          updateCellsBatchingPeriod={16}
          windowSize={9}
          removeClippedSubviews={false}
          scrollEnabled={scrollEnabled}
          directionalLockEnabled
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={<EmptyTodos messageStyle={listStyles.empty} />}
        />
      </View>
    </DragContext.Provider>
  );
}

function EmptyTodos({ messageStyle }: { messageStyle: { color: string } }) {
  return (
    <View style={styles.empty}>
      <Text style={messageStyle}>No todos</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  empty: {
    paddingTop: 48,
    alignItems: 'center',
  },
});

function createListStyles(colors: Palette) {
  return StyleSheet.create({
    empty: {
      color: colors.muted,
      fontSize: 16,
    },
  });
}