
//import React from 'react';
//import DraggableFlatListApp from './src/screens/DraggableFlatListApp';

//const App = () => {
  // return <DraggableFlatListApp />;
//};

//export default App;











import React from 'react';

import {
  StatusBar,
  StyleSheet,
} from 'react-native';

import { GestureHandlerRootView } from 'react-native-gesture-handler';

import TodoScreen from './src/NewScreens/Todo_Screen';

const App = () => {
  console.log('App component running');

  return (
    <GestureHandlerRootView style={styles.container}>
       <StatusBar
        barStyle="dark-content"
      />

     <TodoScreen />

    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
});

export default App;








//import React from 'react';
//import { StatusBar, StyleSheet } from 'react-native';
//import { GestureHandlerRootView } from 'react-native-gesture-handler';

//import ApiLogScreen from './src/NewScreens/ApiLog_Screen';

//const App = () => {
  //return (
    //<GestureHandlerRootView style={styles.container}>
      //<StatusBar
        //barStyle="dark-content"
        //backgroundColor="#F5F6FA"
      ///>

      //<ApiLogScreen />
    //</GestureHandlerRootView>
  //);
//};

//const styles = StyleSheet.create({
  //container: {
    //flex: 1,
  //},
//});

//export default App;
