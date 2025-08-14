import {  useEffect, useState, useMemo } from "react";
import { AmontTodo } from "./amount-todo";
import { ItemTodo } from "./item-todo";
import { FormTodo } from "./form-todo";
import type { Todo, FilterType } from "./types";
import { useDispatch, useSelector} from "react-redux";
import { fetchTodos } from "../../store/slices/todosSlice";
import type { AppDispatch, RootState } from "../../store/index.ts";




export function Todo() {
  
const todosState = useSelector((state: RootState) => state.todos.todos);
  const dispatch = useDispatch<AppDispatch>();

  const [filter, setFilter] = useState<FilterType>("all");

  const filteredTodos = useMemo(
    () =>
      todosState.filter((todo) => {
        if (filter === "all") return true;
        if (filter === "completed") return todo.completed;
        if (filter === "not-completed") return !todo.completed;
        return true;
      }),
    [filter, todosState]
  );

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);


  return (
    <div className="max-w-3xl mx-auto p-5">
      <h1 className="text-3xl font-bold text-center mb-5 text-fuchsia-800">
        Todo List
      </h1>

      <FormTodo/>
      <AmontTodo count={todosState.length} />

      <div className="flex gap-3 justify-between items-center mb-5 bg-gradient-to-r from-fuchsia-50 to-white border border-fuchsia-200 rounded-lg p-3 shadow-sm">
        <label
          htmlFor="filter"
          className="text-fuchsia-800 font-medium text-lg"
        >
          Фильтр:
        </label>
        <select
          name="filter"
          id="filter"
          className="p-2 bg-white border border-fuchsia-200 rounded-md focus:outline-none focus:ring-2 focus:ring-fuchsia-300 text-fuchsia-700 font-medium transition-all"
          value={filter}
          onChange={(e) => setFilter(e.target.value as FilterType)}
        >
          <option value="all">Все</option>
          <option value="completed">Выполненные</option>
          <option value="not-completed">Не выполненные</option>
        </select>
      </div>

      <div className="flex flex-col gap-2">
        {filteredTodos.map((todo) => (
          <ItemTodo
            key={todo.id}
            todo={todo}
          />
        ))}
      </div>
    </div>
  );
}
