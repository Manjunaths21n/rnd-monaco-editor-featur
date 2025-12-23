import { combineReducers, configureStore } from "@reduxjs/toolkit";
import appReducer from './app-slice';

const rootReducer = combineReducers({
    app:appReducer
})

export const AppStore = configureStore({
    reducer:rootReducer,
})

export type AppDispatch = typeof AppStore.dispatch;
export type RootState = ReturnType<typeof AppStore.getState>;