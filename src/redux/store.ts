// import { configureStore } from "@reduxjs/toolkit";
// import { persistReducer, persistStore } from "redux-persist";
// import storage from "redux-persist/lib/storage";
// import {
//     FLUSH,
//     REHYDRATE,
//     PAUSE,
//     PERSIST,
//     PURGE,
//     REGISTER,
// } from "redux-persist";
// import userReducer from "./slice";

// const persistConfig = {
//     key: "root",
//     storage,
// };
// const persistedReducer = persistReducer(
//     persistConfig,
//     userReducer
// )
// export const store = configureStore({
//     reducer: {
//         user: persistedReducer,
//     },
//     middleware: (getDefaultMiddleware) =>
//         getDefaultMiddleware({
//             serializableCheck: {
//                 ignoredActions: [
//                     FLUSH,
//                     REHYDRATE,
//                     PAUSE,
//                     PERSIST,
//                     PURGE,
//                     REGISTER,
//                 ],
//             },
//         }),
//     devTools: false,
// });


// export type RootState = ReturnType<typeof store.getState>
// export type AppDispatch = typeof store.dispatch
// export const persistor = persistStore(store);

import { configureStore } from '@reduxjs/toolkit'
import productsReducer from './productSlice'
import authReducer from './authSlice'

export const store = configureStore({
    reducer: {
        products: productsReducer,
        auth: authReducer,
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

