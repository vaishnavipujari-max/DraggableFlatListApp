
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import DraggableFlatList, {
  RenderItemParams,
} from 'react-native-draggable-flatlist';

import { GestureHandlerRootView } from 'react-native-gesture-handler';

type Item = {
  id: string;
  title: string;
  color: string;
};

const initialData: Item[] = [
  {
    id: '1',
    title: 'Wake up early in the morning and start my day.',
    color: '#FF6B6B',
  },
  {
    id: '2',
    title: 'Complete my React Native project successfully.',
    color: '#4F8EF7',
  },
  {
    id: '3',
    title: 'Learn how to use Draggable FlatList.',
    color: '#27AE60',
  },
  {
    id: '4',
    title: 'Practice coding every day to improve my skills.',
    color: '#9B59B6',
  },
  {
    id: '5',
    title: 'Complete all my daily tasks on time.',
    color: '#F39C12',
  },
  {
    id: '6',
    title: 'Learn something new and interesting today.',
    color: '#16A6A1',
  },
];

const DraggableFlatListApp = () => {
  const [data, setData] = useState<Item[]>(initialData);

  // Create a new key whenever the card order changes
  const orderKey = data.map(item => item.id).join('-');

  const renderCard = (item: Item, position: number) => (
    <View
      style={[
        styles.card,
        { backgroundColor: item.color },
      ]}
    >
      <Text style={styles.number}>
        {position}.
      </Text>

      <Text style={styles.itemText}>
        {item.title}
      </Text>
    </View>
  );

  const renderItem = ({
    item,
    drag,
    isActive,
    getIndex,
  }: RenderItemParams<Item>) => {
    const position = (getIndex() ?? 0) + 1;

    return (
      <TouchableOpacity
        style={styles.cardWrapper}
        onLongPress={drag}
        delayLongPress={250}
        activeOpacity={1}
      >
        <View
          style={[
            styles.cardContainer,
            isActive && styles.activeCard,
          ]}
        >
          {renderCard(item, position)}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <GestureHandlerRootView style={styles.root}>
      <View style={styles.container}>

        <Text style={styles.heading}>
          Draggable FlatList
        </Text>

        <Text style={styles.subtitle}>
          Touch, hold and drag cards up or down
        </Text>

        <DraggableFlatList
          key={orderKey}
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}

          removeClippedSubviews={false}
          initialNumToRender={6}
          maxToRenderPerBatch={6}
          windowSize={10}

          // Placeholder uses the same layout as the original card
          renderPlaceholder={({ item, index }) => (
            <View style={styles.cardWrapper}>
              <View style={styles.cardContainer}>
                {renderCard(item, index + 1)}
              </View>
            </View>
          )}

          // Save the new order after dragging
          onDragEnd={({ data: newData }) => {
            requestAnimationFrame(() => {
              setData([...newData]);
            });
          }}

          activationDistance={5}
          autoscrollThreshold={40}
          autoscrollSpeed={8}
          dragItemOverflow={false}

          containerStyle={styles.list}
          contentContainerStyle={styles.listContent}

          animationConfig={{
            damping: 25,
            stiffness: 120,
            mass: 0.4,
          }}
        />

      </View>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({

  root: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },

  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    paddingTop: 60,
  },

  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#222222',
  },

  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginHorizontal: 20,
    marginVertical: 15,
    color: '#666666',
  },

  list: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },

  listContent: {
    paddingBottom: 0,
    backgroundColor: '#F5F6FA',
  },

  // Fixed row height without vertical gaps
  cardWrapper: {
    height: 95,
    marginHorizontal: 20,
    marginVertical: 0,
    padding: 0,
  },

  cardContainer: {
    flex: 1,
  },

  card: {
    flex: 1,
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  number: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginRight: 12,
  },

  itemText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    lineHeight: 24,
  },

  activeCard: {
    opacity: 1,
  },

});

export default DraggableFlatListApp;
