import { createContext, useContext } from 'react';
import type { SharedValue } from 'react-native-reanimated';

export const TODO_ROW_HEIGHT = 88;
const EDGE = 72;
const MAX_SCROLL_STEP = 18;

export type DragState = {
  positions: SharedValue<Record<string, number>>;
  activeId: SharedValue<string | null>;
  slack: SharedValue<number>;
  scrollY: SharedValue<number>;
  scrollAtStart: SharedValue<number>;
  touchTranslation: SharedValue<number>;
  startIndex: SharedValue<number>;
  itemCount: SharedValue<number>;
  listTop: SharedValue<number>;
  fingerY: SharedValue<number>;
  originalPositions: SharedValue<Record<string, number>>;
  containerHeight: SharedValue<number>;
  contentHeight: SharedValue<number>;
  onDragStart: () => void;
  onDragFinish: (positions: Record<string, number>) => void;
};

export const DragContext = createContext<DragState | null>(null);

export function useDragState() {
  const value = useContext(DragContext);
  if (!value) {
    throw new Error('Todo drag list is missing its provider');
  }
  return value;
}

export function shiftPositions(
  current: Record<string, number>,
  id: string,
  to: number,
): Record<string, number> {
  'worklet';
  const from = current[id];
  if (from === undefined || from === to) {
    return current;
  }
  const next: Record<string, number> = {};
  const keys = Object.keys(current);
  for (let index = 0; index < keys.length; index += 1) {
    const key = keys[index];
    const position = current[key];
    if (key === id) {
      next[key] = to;
    } else if (from < to && position > from && position <= to) {
      next[key] = position - 1;
    } else if (to < from && position < from && position >= to) {
      next[key] = position + 1;
    } else {
      next[key] = position;
    }
  }
  return next;
}

export function applyTranslation(
  positions: SharedValue<Record<string, number>>,
  activeId: SharedValue<string | null>,
  slack: SharedValue<number>,
  startIndex: SharedValue<number>,
  itemCount: SharedValue<number>,
  totalDy: number,
) {
  'worklet';
  const id = activeId.value;
  if (id === null || positions.value[id] === undefined) {
    return;
  }
  const count = itemCount.value;
  if (count <= 0) {
    return;
  }
  const maxTop = (count - 1) * TODO_ROW_HEIGHT;
  const desiredTop = Math.min(
    Math.max(0, startIndex.value * TODO_ROW_HEIGHT + totalDy),
    maxTop,
  );
  const center = desiredTop + TODO_ROW_HEIGHT / 2;
  const nextIndex = Math.min(
    count - 1,
    Math.max(0, Math.floor(center / TODO_ROW_HEIGHT)),
  );
  slack.value = desiredTop - nextIndex * TODO_ROW_HEIGHT;
  if (positions.value[id] !== nextIndex) {
    positions.value = shiftPositions(positions.value, id, nextIndex);
  }
}

export function autoScrollStep(
  activeId: SharedValue<string | null>,
  fingerY: SharedValue<number>,
  scrollY: SharedValue<number>,
  scrollAtStart: SharedValue<number>,
  touchTranslation: SharedValue<number>,
  containerHeight: SharedValue<number>,
  contentHeight: SharedValue<number>,
  positions: SharedValue<Record<string, number>>,
  slack: SharedValue<number>,
  startIndex: SharedValue<number>,
  itemCount: SharedValue<number>,
  scrollList: (offset: number) => void,
) {
  'worklet';
  if (activeId.value === null || fingerY.value < 0) {
    return;
  }
  const y = fingerY.value;
  const viewHeight = containerHeight.value;
  let delta = 0;
  if (y < EDGE) {
    delta = -((EDGE - y) / EDGE) * MAX_SCROLL_STEP;
  } else if (y > viewHeight - EDGE) {
    delta = ((y - (viewHeight - EDGE)) / EDGE) * MAX_SCROLL_STEP;
  }
  if (delta !== 0) {
    const maxOffset = Math.max(0, contentHeight.value - viewHeight);
    const next = Math.min(maxOffset, Math.max(0, scrollY.value + delta));
    if (next !== scrollY.value) {
      scrollY.value = next;
      scrollList(next);
    }
  }
  applyTranslation(
    positions,
    activeId,
    slack,
    startIndex,
    itemCount,
    touchTranslation.value + (scrollY.value - scrollAtStart.value),
  );
}