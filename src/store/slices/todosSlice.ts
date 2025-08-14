import {createSlice, type PayloadAction, createAsyncThunk} from '@reduxjs/toolkit';
import type { Todo } from "../../components/todo/types";
import axios from "axios";

interface TodosState {
    todos: Todo[];
    isLoading: boolean;
}

const initialState: TodosState = {
    todos: [],
    isLoading: false
};

//action 
export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
    const response = await  axios.get('http://localhost:4200/todos');
 return response.data;
})

//to save data
export const fetchAddTodo = createAsyncThunk('todos/fetchAddTodos', async (todo: Todo) => {
    const response = await axios.post('http://localhost:4200/todos', todo);
 return response.data;
    
})
export const fetchUpdateTodo = createAsyncThunk('todos/fetchUpdateTodos', async ({id, text}: { id: string; text: string }) => {
    const response = await axios.patch(`http://localhost:4200/todos/${id}`, {text});
 return response.data;
    
})

export const fetchRemoveTodo = createAsyncThunk(
    'todos/fetchRemoveTodos',
    async (id: string) => {
      await axios.delete(`http://localhost:4200/todos/${id}`);
      return id; // return the id explicitly
    
})
export const fetchToggleTodo = createAsyncThunk('todos/fetchToggleTodos', async ({id, completed}: { id: string; completed: boolean }) => {
    const response = await axios.patch(`http://localhost:4200/todos/${id}`, {completed});
 return response.data;
})


const todosSlice = createSlice({
    name: "todos",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
      builder.addCase(
        fetchTodos.fulfilled,
        (state, action: PayloadAction<Todo[]>) => {
          state.todos = action.payload;
        }
      );
      builder.addCase(
        fetchAddTodo.fulfilled,
        (state, action: PayloadAction<Todo>) => {
          state.todos.push(action.payload);
        }
      );
      builder.addCase(
        fetchRemoveTodo.fulfilled,
        (state, action: PayloadAction<string>) => {
          state.todos = state.todos.filter((todo) => todo.id !== action.payload);
        }
      );
      builder.addCase(
        fetchUpdateTodo.fulfilled,
        (state, action: PayloadAction<Todo>) => {
          state.todos = state.todos.map((todo) =>
            todo.id === action.payload.id ? action.payload : todo
          );
        }
      );
      builder.addCase(
        fetchToggleTodo.fulfilled,
        (state, action: PayloadAction<Todo>) => {
          state.todos = state.todos.map((todo) =>
            todo.id === action.payload.id ? action.payload : todo
          );
        }
      );
    },
  });


export default todosSlice.reducer;
