import {combineReducers, configureStore} from '@reduxjs/toolkit';
import {
  persistReducer,
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'reduxjs-toolkit-persist';
import EncryptedStorage from 'react-native-encrypted-storage';
import autoMergeLevel1 from 'reduxjs-toolkit-persist/lib/stateReconciler/autoMergeLevel1';

import userSlice from './slices/userSlice';
import cartSlice from './slices/cartSlice';
import themeSlice from './slices/themeSlice';
import userRoleSlice from './slices/userRoleSlice';

const persistConfig = {
  key: 'root',
  storage: EncryptedStorage,
  stateReconciler: autoMergeLevel1,
};

const reducers = combineReducers({
  userReducer: userSlice,
  cartReducer: cartSlice,
  themeReducer: themeSlice,
  roleReducer:  userRoleSlice
});

const _persistedReducer = persistReducer(persistConfig, reducers);

export const store = configureStore({
  reducer: _persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistedStore = persistStore(store);
