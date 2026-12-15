

// import React, { useCallback, useEffect, useState } from 'react';

// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ActivityIndicator,
//   SafeAreaView,
// } from 'react-native';

// import DraggableFlatList, {
//   RenderItemParams,
// } from 'react-native-draggable-flatlist';

// import { GestureHandlerRootView } from 'react-native-gesture-handler';

// import { getTodos } from '../services/todoApi';
// import { Todo } from '../types/todo';

// // Card colors
// const todoColors = [
//   '#FF6B6B',
//   '#4F8EF7',
//   '#27AE60',
//   '#9B59B6',
//   '#F39C12',
//   '#16A6A1',
// ];

// const TodoScreen = () => {
//   console.log('TODO SCREEN COMPONENT RENDERED');

//   const [todos, setTodos] = useState<Todo[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   const orderKey = todos.map(item => item.id).join('-');

//   // Fetch todos from API
//   const loadTodos = useCallback(async () => {
//     try {
//       console.log('\n========== LOAD TODOS STARTED ==========');

//       setLoading(true);
//       setError('');

//       // Call API service
//       console.log('CALLING GET TODOS API...');

//       const response = await getTodos();

//       console.log('\n========== API FUNCTION RETURNED ==========');
//       console.log('SUCCESS: true');
//       console.log('TOTAL ITEMS:', response.length);

//       console.log(
//         'INITIAL TODO IDS:',
//         response.map(item => item.id),
//       );

//       // Log each todo details
//       console.log('\n========== TODO DETAILS ==========');

//       response.forEach(item => {
//         console.log('TODO ID:', item.id);
//         console.log('TODO:', item.todo);
//         console.log('COMPLETED:', item.completed);
//         console.log('USER ID:', item.userId);
//         console.log('----------------------------');
//       });

//       // Store API response in state
//       setTodos(response);

//       console.log('TODOS STORED SUCCESSFULLY');

//     } catch (err) {
//       console.log('\n========== API REQUEST FAILED ==========');
//       console.log('ERROR:', err);

//       setError('Unable to load todos. Please try again.');

//     } finally {
//       setLoading(false);
//       console.log('========== LOADING FINISHED ==========');
//     }
//   }, []);

//   // Run API when screen opens
//   useEffect(() => {
//     console.log('TODO SCREEN MOUNTED');
//     console.log('CALLING LOAD TODOS');

//     loadTodos();
//   }, [loadTodos]);

//   // Reusable card
//   const renderCard = (item: Todo, position: number) => {
//     const backgroundColor =
//       todoColors[(item.id - 1) % todoColors.length];

//     return (
//       <View
//         style={[
//           styles.card,
//           { backgroundColor },
//         ]}
//       >
//         {/* Actual ID from API */}
//         <Text style={styles.number}>
//           ID: {item.id}
//         </Text>

//         <View style={styles.textContainer}>
//           {/* Todo text */}
//           <Text style={styles.itemText}>
//             {item.todo}
//           </Text>

//           {/* Actual status from API */}
//           <Text style={styles.status}>
//            completed
//           </Text>

//         </View>
//       </View>
//     );
//   };

//   // Render each draggable item
//   const renderItem = ({
//     item,
//     drag,
//     isActive,
//     getIndex,
//   }: RenderItemParams<Todo>) => {
//     const position = (getIndex() ?? 0) + 1;

//     return (
//       <TouchableOpacity
//         style={styles.cardWrapper}
//         onLongPress={() => {
//           console.log('\n========== DRAG REQUESTED ==========');
//           console.log('TODO ID:', item.id);
//           console.log('TODO:', item.todo);

//           drag();
//         }}
//         delayLongPress={250}
//         activeOpacity={1}
//       >
//         <View
//           style={[
//             styles.cardContainer,
//             isActive && styles.activeCard,
//           ]}
//         >
//           {renderCard(item, position)}
//         </View>
//       </TouchableOpacity>
//     );
//   };

//   // Loading screen
//   if (loading) {
//     return (
//       <GestureHandlerRootView style={styles.root}>
//         <SafeAreaView style={styles.safeArea}>
//           <View style={styles.center}>
//             <ActivityIndicator
//               size="large"
//               color="#2563EB"
//             />

//             <Text style={styles.message}>
//               Loading todos...
//             </Text>
//           </View>
//         </SafeAreaView>
//       </GestureHandlerRootView>
//     );
//   }

//   // Error screen
//   if (error) {
//     return (
//       <GestureHandlerRootView style={styles.root}>
//         <SafeAreaView style={styles.safeArea}>
//           <View style={styles.center}>
//             <Text style={styles.message}>
//               {error}
//             </Text>

//             <TouchableOpacity
//               style={styles.retryButton}
//               onPress={loadTodos}
//             >
//               <Text style={styles.retryText}>
//                 Try Again
//               </Text>
//             </TouchableOpacity>
//           </View>
//         </SafeAreaView>
//       </GestureHandlerRootView>
//     );
//   }

//   // Main screen
//   return (
//     <GestureHandlerRootView style={styles.root}>
//       <SafeAreaView style={styles.safeArea}>
//         <View style={styles.container}>

//           <Text style={styles.heading}>
//             Draggable Todo List
//           </Text>

//           <Text style={styles.subtitle}>
//             Touch, hold and drag todos up or down
//           </Text>

//           <DraggableFlatList
//             key={orderKey}
//             data={todos}
//             keyExtractor={(item) => item.id.toString()}
//             renderItem={renderItem}

//             // Placeholder at original position
//             renderPlaceholder={({ item, index }) => {
//               console.log(
//                 'PLACEHOLDER RENDERED:',
//                 item.id,
//                 'POSITION:',
//                 index + 1,
//               );

//               return (
//                 <View style={styles.cardWrapper}>
//                   <View style={styles.cardContainer}>
//                     {renderCard(item, index + 1)}
//                   </View>
//                 </View>
//               );
//             }}

//               // Drag started
//             onDragBegin={(index) => {
//               console.log('\n========== DRAG STARTED ==========');
//               console.log('FROM INDEX:', index);
//               console.log('TODO ID:', todos[index]?.id);
//             }}

//             // Drag completed
//             onDragEnd={({ data, from, to }) => {
//               console.log('\n========== DRAG COMPLETED ==========');
//               console.log('MOVED FROM:', from);
//               console.log('MOVED TO:', to);

//               console.log(
//                 'NEW TODO ID ORDER:',
//                 data.map(item => item.id),
//               );

//               setTodos(data);
//             }}

//             // Placeholder position changed
//             onPlaceholderIndexChange={(index) => {
//               console.log('PLACEHOLDER POSITION:', index);
//             }}

//             // List scrolling
//             onScrollOffsetChange={(offset) => {
//               console.log('SCROLL OFFSET:', Math.round(offset));
//             }}

//             activationDistance={8}
//             autoscrollThreshold={30}
//             autoscrollSpeed={10}
//             dragItemOverflow={false}

//             removeClippedSubviews={false}
//             initialNumToRender={10}
//             maxToRenderPerBatch={10}
//             windowSize={10}

//             containerStyle={styles.list}
//             contentContainerStyle={styles.listContent}

//             animationConfig={{
//               damping: 25,
//               stiffness: 120,
//               mass: 0.4,
//             }}
//           />

//         </View>
//       </SafeAreaView>
//     </GestureHandlerRootView>
//   );
// };

// // Styles
// const styles = StyleSheet.create({

//   root: {
//     flex: 1,
//     backgroundColor: '#F5F6FA',
//   },

//   safeArea: {
//     flex: 1,
//     backgroundColor: '#F5F6FA',
//   },

//   container: {
//     flex: 1,
//     backgroundColor: '#F5F6FA',
//     paddingTop: 15,
//   },

//   heading: {
//     fontSize: 25,
//     fontWeight: 'bold',
//     textAlign: 'center',
//     color: '#222222',
//   },

//   subtitle: {
//     fontSize: 14,
//     textAlign: 'center',
//     marginHorizontal: 20,
//     marginVertical: 15,
//     color: '#666666',
//   },

//   list: {
//     flex: 1,
//     backgroundColor: '#F5F6FA',
//   },

//   listContent: {
//     paddingBottom: 20,
//     backgroundColor: '#F5F6FA',
//   },

//   cardWrapper: {
//     height: 95,
//     marginHorizontal: 20,
//     marginBottom: 10,
//     padding: 0,
//   },

//   cardContainer: {
//     flex: 1,
//   },

//   card: {
//     flex: 1,
//     borderRadius: 12,
//     paddingHorizontal: 18,
//     paddingVertical: 10,
//     flexDirection: 'row',
//     alignItems: 'center',
//   },

//   number: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#FFFFFF',
//     marginRight: 12,
//   },

//   textContainer: {
//     flex: 1,
//   },

//   itemText: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#FFFFFF',
//     lineHeight: 24,
//   },

//   status: {
//     fontSize: 12,
//     color: '#FFFFFF',
//     marginTop: 4,
//   },

//   position: {
//     fontSize: 11,
//     color: '#FFFFFF',
//     marginTop: 2,
//   },

//   activeCard: {
//     opacity: 1,
//   },

//   center: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   message: {
//     marginTop: 12,
//     fontSize: 16,
//     color: '#555555',
//     textAlign: 'center',
//   },

//   retryButton: {
//     marginTop: 15,
//     paddingHorizontal: 20,
//     paddingVertical: 10,
//     backgroundColor: '#2563EB',
//     borderRadius: 8,
//   },

//   retryText: {
//     color: '#FFFFFF',
//     fontSize: 15,
//     fontWeight: '600',
//   },
// });

// export default TodoScreen;


//2


// import React, { useCallback, useEffect, useState } from 'react';

// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ActivityIndicator,
//   SafeAreaView,
// } from 'react-native';

// import DraggableFlatList, {
//   RenderItemParams,
// } from 'react-native-draggable-flatlist';

// import { GestureHandlerRootView } from 'react-native-gesture-handler';

// import { getTodos } from '../services/todoApi';
// import { Todo } from '../types/todo';

// // Card colors
// const todoColors = [
//   '#FF6B6B',
//   '#4F8EF7',
//   '#27AE60',
//   '#9B59B6',
//   '#F39C12',
//   '#16A6A1',
// ];

// const TodoScreen = () => {
//   console.log('TODO SCREEN COMPONENT RENDERED');

//   const [todos, setTodos] = useState<Todo[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   // Fetch todos from API
//   const loadTodos = useCallback(async () => {
//     try {
//       console.log('\n========== LOAD TODOS STARTED ==========');

//       setLoading(true);
//       setError('');

//       console.log('CALLING GET TODOS API...');

//       const response = await getTodos();

//       console.log('\n========== API FUNCTION RETURNED ==========');
//       console.log('SUCCESS: true');
//       console.log('TOTAL ITEMS:', response.length);

//       console.log(
//         'INITIAL TODO IDS:',
//         response.map(item => item.id),
//       );

//       console.log('\n========== TODO DETAILS ==========');

//       response.forEach(item => {
//         console.log('TODO ID:', item.id);
//         console.log('TODO:', item.todo);
//         console.log('COMPLETED:', item.completed);
//         console.log('USER ID:', item.userId);
//         console.log('----------------------------');
//       });

//       setTodos(response);

//       console.log('TODOS STORED SUCCESSFULLY');

//     } catch (err) {
//       console.log('\n========== API REQUEST FAILED ==========');
//       console.log('ERROR:', err);

//       setError('Unable to load todos. Please try again.');

//     } finally {
//       setLoading(false);
//       console.log('========== LOADING FINISHED ==========');
//     }
//   }, []);

//   // Run API when screen opens
//   useEffect(() => {
//     console.log('TODO SCREEN MOUNTED');
//     console.log('CALLING LOAD TODOS');

//     loadTodos();
//   }, [loadTodos]);

//   // Reusable card
//   const renderCard = (item: Todo, position: number) => {
//     const backgroundColor =
//       todoColors[(item.id - 1) % todoColors.length];

//     return (
//       <View
//         style={[
//           styles.card,
//           { backgroundColor },
//         ]}
//       >
//         <Text style={styles.number}>
//           ID: {item.id}
//         </Text>

//         <View style={styles.textContainer}>
//           <Text style={styles.itemText}>
//             {item.todo}
//           </Text>

//           <Text style={styles.status}>
//             {item.completed ? 'Completed' : 'Pending'}
//           </Text>

//           <Text style={styles.position}>
//             Position: {position}
//           </Text>
//         </View>
//       </View>
//     );
//   };

//   // Render each draggable item
//   const renderItem = ({
//     item,
//     drag,
//     isActive,
//     getIndex,
//   }: RenderItemParams<Todo>) => {
//     const position = (getIndex() ?? 0) + 1;

//     return (
//       <TouchableOpacity
//         style={styles.cardWrapper}
//         onLongPress={() => {
//           console.log('\n========== DRAG REQUESTED ==========');
//           console.log('TODO ID:', item.id);
//           console.log('TODO:', item.todo);

//           drag();
//         }}
//         delayLongPress={250}
//         activeOpacity={1}
//       >
//         <View
//           style={[
//             styles.cardContainer,
//             isActive && styles.activeCard,
//           ]}
//         >
//           {renderCard(item, position)}
//         </View>
//       </TouchableOpacity>
//     );
//   };

//   // Loading screen
//   if (loading) {
//     return (
//       <GestureHandlerRootView style={styles.root}>
//         <SafeAreaView style={styles.safeArea}>
//           <View style={styles.center}>
//             <ActivityIndicator
//               size="large"
//               color="#2563EB"
//             />

//             <Text style={styles.message}>
//               Loading todos...
//             </Text>
//           </View>
//         </SafeAreaView>
//       </GestureHandlerRootView>
//     );
//   }

//   // Error screen
//   if (error) {
//     return (
//       <GestureHandlerRootView style={styles.root}>
//         <SafeAreaView style={styles.safeArea}>
//           <View style={styles.center}>
//             <Text style={styles.message}>
//               {error}
//             </Text>

//             <TouchableOpacity
//               style={styles.retryButton}
//               onPress={loadTodos}
//             >
//               <Text style={styles.retryText}>
//                 Try Again
//               </Text>
//             </TouchableOpacity>
//           </View>
//         </SafeAreaView>
//       </GestureHandlerRootView>
//     );
//   }

//   // Main screen
//   return (
//     <GestureHandlerRootView style={styles.root}>
//       <SafeAreaView style={styles.safeArea}>
//         <View style={styles.container}>

//           <Text style={styles.heading}>
//             Draggable Todo List
//           </Text>

//           <Text style={styles.subtitle}>
//             Touch, hold and drag todos up or down
//           </Text>

//           <DraggableFlatList
//             // IMPORTANT: Do not add a dynamic key here.
//             // Keeping the list mounted preserves its scroll position.

//             data={todos}
//             keyExtractor={(item) => item.id.toString()}
//             renderItem={renderItem}

//             // Placeholder at original position
//             renderPlaceholder={({ item, index }) => {
//               console.log(
//                 'PLACEHOLDER RENDERED:',
//                 item.id,
//                 'POSITION:',
//                 index + 1,
//               );

//               return (
//                 <View style={styles.cardWrapper}>
//                   <View style={styles.cardContainer}>
//                     {renderCard(item, index + 1)}
//                   </View>
//                 </View>
//               );
//             }}

//             // Drag started
//             onDragBegin={(index) => {
//               console.log('\n========== DRAG STARTED ==========');
//               console.log('FROM INDEX:', index);
//               console.log('TODO ID:', todos[index]?.id);
//             }}

//             // Drag completed
//             onDragEnd={({ data, from, to }) => {
//               console.log('\n========== DRAG COMPLETED ==========');
//               console.log('MOVED FROM:', from);
//               console.log('MOVED TO:', to);

//               console.log(
//                 'NEW TODO ID ORDER:',
//                 data.map(item => item.id),
//               );

//               setTodos(data);
//             }}

//             // Placeholder position changed
//             onPlaceholderIndexChange={(index) => {
//               console.log('PLACEHOLDER POSITION:', index);
//             }}

//             // List scrolling
//             onScrollOffsetChange={(offset) => {
//               console.log('SCROLL OFFSET:', Math.round(offset));
//             }}

//             activationDistance={8}
//             autoscrollThreshold={30}
//             autoscrollSpeed={10}
//             dragItemOverflow={false}

//             removeClippedSubviews={false}
//             initialNumToRender={10}
//             maxToRenderPerBatch={10}
//             windowSize={10}

//             containerStyle={styles.list}
//             contentContainerStyle={styles.listContent}

//             animationConfig={{
//               damping: 25,
//               stiffness: 120,
//               mass: 0.4,
//             }}
//           />

//         </View>
//       </SafeAreaView>
//     </GestureHandlerRootView>
//   );
// };

// // Styles
// const styles = StyleSheet.create({

//   root: {
//     flex: 1,
//     backgroundColor: '#F5F6FA',
//   },

//   safeArea: {
//     flex: 1,
//     backgroundColor: '#F5F6FA',
//   },

//   container: {
//     flex: 1,
//     backgroundColor: '#F5F6FA',
//     paddingTop: 15,
//   },

//   heading: {
//     fontSize: 25,
//     fontWeight: 'bold',
//     textAlign: 'center',
//     color: '#222222',
//   },

//   subtitle: {
//     fontSize: 14,
//     textAlign: 'center',
//     marginHorizontal: 20,
//     marginVertical: 15,
//     color: '#666666',
//   },

//   list: {
//     flex: 1,
//     backgroundColor: '#F5F6FA',
//   },

//   listContent: {
//     paddingBottom: 20,
//     backgroundColor: '#F5F6FA',
//   },

//   cardWrapper: {
//     height: 95,
//     marginHorizontal: 20,
//     marginBottom: 10,
//     padding: 0,
//   },

//   cardContainer: {
//     flex: 1,
//   },

//   card: {
//     flex: 1,
//     borderRadius: 12,
//     paddingHorizontal: 18,
//     paddingVertical: 10,
//     flexDirection: 'row',
//     alignItems: 'center',
//   },

//   number: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#FFFFFF',
//     marginRight: 12,
//   },

//   textContainer: {
//     flex: 1,
//   },

//   itemText: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#FFFFFF',
//     lineHeight: 24,
//   },

//   status: {
//     fontSize: 12,
//     color: '#FFFFFF',
//     marginTop: 4,
//   },

//   position: {
//     fontSize: 11,
//     color: '#FFFFFF',
//     marginTop: 2,
//   },

//   activeCard: {
//     opacity: 1,
//   },

//   center: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   message: {
//     marginTop: 12,
//     fontSize: 16,
//     color: '#555555',
//     textAlign: 'center',
//   },

//   retryButton: {
//     marginTop: 15,
//     paddingHorizontal: 20,
//     paddingVertical: 10,
//     backgroundColor: '#2563EB',
//     borderRadius: 8,
//   },

//   retryText: {
//     color: '#FFFFFF',
//     fontSize: 15,
//     fontWeight: '600',
//   },

// });

// export default TodoScreen;


//3


import React, { useCallback, useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';

import DraggableFlatList, {
  RenderItemParams,
} from 'react-native-draggable-flatlist';

import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { getTodos } from '../services/todoApi';
import { Todo } from '../types/todo';

// Card colors
const todoColors = [
  '#FF6B6B',
  '#4F8EF7',
  '#27AE60',
  '#9B59B6',
  '#F39C12',
  '#16A6A1',
];

const TodoScreen = () => {
  console.log('TODO SCREEN COMPONENT RENDERED');

  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch todos from API
  const loadTodos = useCallback(async () => {
    try {
      console.log('\n========== LOAD TODOS STARTED ==========');

      setLoading(true);
      setError('');

      console.log('CALLING GET TODOS API...');

      const response = await getTodos();

      console.log('\n========== API FUNCTION RETURNED ==========');
      console.log('SUCCESS: true');
      console.log('TOTAL ITEMS:', response.length);

      console.log(
        'INITIAL TODO IDS:',
        response.map(item => item.id),
      );

      console.log('\n========== TODO DETAILS ==========');

      response.forEach(item => {
        console.log('TODO ID:', item.id);
        console.log('TODO:', item.todo);
        console.log('COMPLETED:', item.completed);
        console.log('USER ID:', item.userId);
        console.log('----------------------------');
      });

      setTodos(response);

      console.log('TODOS STORED SUCCESSFULLY');

    } catch (err) {
      console.log('\n========== API REQUEST FAILED ==========');
      console.log('ERROR:', err);

      setError('Unable to load todos. Please try again.');

    } finally {
      setLoading(false);
      console.log('========== LOADING FINISHED ==========');
    }
  }, []);

  // Run API when screen opens
  useEffect(() => {
    console.log('TODO SCREEN MOUNTED');
    loadTodos();
  }, [loadTodos]);

  // Reusable card
  const renderCard = (item: Todo, position: number) => {
    const backgroundColor =
      todoColors[(item.id - 1) % todoColors.length];

    return (
      <View
        style={[
          styles.card,
          { backgroundColor },
        ]}
      >
        <Text style={styles.number}>
          ID: {item.id}
        </Text>

        <View style={styles.textContainer}>

          <Text style={styles.itemText}>
            {item.todo}
          </Text>

          <Text style={styles.status}>
            {item.completed ? 'Completed' : 'Pending'}
          </Text>

          <Text style={styles.position}>
            Position: {position}
          </Text>

        </View>
      </View>
    );
  };

  // Render each draggable item
  const renderItem = ({
    item,
    drag,
    isActive,
    getIndex,
  }: RenderItemParams<Todo>) => {

    const position = (getIndex() ?? 0) + 1;

    return (
      <TouchableOpacity
        style={styles.cardWrapper}
        onLongPress={() => {
          console.log('\n========== DRAG REQUESTED ==========');
          console.log('TODO ID:', item.id);
          console.log('TODO:', item.todo);

          drag();
        }}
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

  // Loading screen
  if (loading) {
    return (
      <GestureHandlerRootView style={styles.root}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.center}>

            <ActivityIndicator
              size="large"
              color="#2563EB"
            />

            <Text style={styles.message}>
              Loading todos...
            </Text>

          </View>
        </SafeAreaView>
      </GestureHandlerRootView>
    );
  }

  // Error screen
  if (error) {
    return (
      <GestureHandlerRootView style={styles.root}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.center}>

            <Text style={styles.message}>
              {error}
            </Text>

            <TouchableOpacity
              style={styles.retryButton}
              onPress={loadTodos}
            >
              <Text style={styles.retryText}>
                Try Again
              </Text>
            </TouchableOpacity>

          </View>
        </SafeAreaView>
      </GestureHandlerRootView>
    );
  }

  // Main screen
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaView style={styles.safeArea}>

        <View style={styles.container}>

          <Text style={styles.heading}>
            Draggable Todo List
          </Text>

          <Text style={styles.subtitle}>
            Touch, hold and drag todos up or down
          </Text>

          <DraggableFlatList
            // Keep the list mounted after reordering.
            // Do not add a dynamic key.

            data={todos}

            keyExtractor={(item) => item.id.toString()}

            renderItem={renderItem}

            // Drag started
            onDragBegin={(index) => {
              console.log('\n========== DRAG STARTED ==========');
              console.log('FROM INDEX:', index);
              console.log('TODO ID:', todos[index]?.id);
            }}

            // Drag completed
            onDragEnd={({ data, from, to }) => {
              console.log('\n========== DRAG COMPLETED ==========');

              console.log('MOVED FROM:', from);
              console.log('MOVED TO:', to);

              console.log(
                'NEW TODO ID ORDER:',
                data.map(item => item.id),
              );

              setTodos(data);
            }}

            // Placeholder position changed
            onPlaceholderIndexChange={(index) => {
              console.log('PLACEHOLDER POSITION:', index);
            }}

            // List scrolling
            onScrollOffsetChange={(offset) => {
              console.log('SCROLL OFFSET:', Math.round(offset));
            }}

activationDistance={8}
autoscrollThreshold={60}
autoscrollSpeed={50}
dragItemOverflow={false}

            removeClippedSubviews={false}

            initialNumToRender={10}

            maxToRenderPerBatch={10}

            windowSize={10}

            containerStyle={styles.list}

            contentContainerStyle={styles.listContent}

            animationConfig={{
              damping: 25,
              stiffness: 120,
              mass: 0.4,
            }}
          />

        </View>

      </SafeAreaView>
    </GestureHandlerRootView>
  );
};

// Styles
const styles = StyleSheet.create({

  root: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },

  safeArea: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },

  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    paddingTop: 15,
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
    paddingBottom: 20,
    backgroundColor: '#F5F6FA',
  },

  // Consistent row height
  cardWrapper: {
    height: 105,
    marginHorizontal: 20,
    marginBottom: 0,
    padding: 0,
  },

  cardContainer: {
    flex: 1,
  },

  // Card height is 95 with 10 points bottom spacing
  card: {
    flex: 1,
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  number: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginRight: 12,
  },

  textContainer: {
    flex: 1,
  },

  itemText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    lineHeight: 24,
  },

  status: {
    fontSize: 12,
    color: '#FFFFFF',
    marginTop: 4,
  },

  position: {
    fontSize: 11,
    color: '#FFFFFF',
    marginTop: 2,
  },

  activeCard: {
    opacity: 1,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  message: {
    marginTop: 12,
    fontSize: 16,
    color: '#555555',
    textAlign: 'center',
  },

  retryButton: {
    marginTop: 15,
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#2563EB',
    borderRadius: 8,
  },

  retryText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },

});

export default TodoScreen;
