import {configureStore} from '@reduxjs/toolkit';
// Import your slices here
import todosReducer from './slices/todosSlice';

export const store = configureStore({
    reducer: {
        todos: todosReducer,
    },
});


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;