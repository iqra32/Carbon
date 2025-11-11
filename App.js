import React, {useEffect} from 'react';
import {StatusBar, StyleSheet} from 'react-native';

import {Provider} from 'react-redux';
import {PersistGate} from 'reduxjs-toolkit-persist/integration/react';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';
import AppNavigation from './src/navigation/AuthScreen';
import {persistedStore, store} from './src/redux/store';


export default function App() {
 

  return (
    <Provider store={store}>
       <StatusBar
          barStyle="dark-content"
          backgroundColor={'#F4F4F4'}
        />
      <PersistGate loading={null} persistor={persistedStore}>
        <SafeAreaProvider>
          <SafeAreaView style={styles.safeAreaFlex}>
        <AppNavigation />
                </SafeAreaView>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
}

const styles = StyleSheet.create({
  safeAreaFlex: {
    flex: 1,
  },
});
