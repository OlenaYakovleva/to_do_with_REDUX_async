import { useEffect, useRef } from "react";
import type { Todo } from "./types";
import { useDispatch } from "react-redux";
import type  { AppDispatch } from "../../store";
import { fetchAddTodo } from "../../store/slices/todosSlice";




export function FormTodo() {
  const inputTextRef = useRef<HTMLInputElement>(null);
const dispatch = useDispatch<AppDispatch>();


  const addTodoForm = (e: React.FormEvent) => {
    e.preventDefault();

    if (inputTextRef.current?.value === "") return;

    const newTodo: Todo = {
      text: inputTextRef.current!.value,
      completed: false,
    };
    inputTextRef.current!.value = "";
    dispatch(fetchAddTodo(newTodo));
   
  };

  useEffect(() => {
    inputTextRef.current?.focus();
  });

  return (
    <form onSubmit={addTodoForm}>
      <div>
        <label className="block mb-2 text-fuchsia-800 text-xl" htmlFor="task">
          Добавить задачу:
        </label>
        <input
          id="text"
          className="w-full p-2 border border-gray-300 rounded mb-5 focus:outline-none focus:border-fuchsia-500 transition-colors placeholder:text-gray-400"
          type="text"
          placeholder="Что нужно сделать?"
          ref={inputTextRef}
        />
      </div>
      <div className="flex gap-2 justify-end mb-5">
        <button
          type="submit"
          className="p-2 bg-fuchsia-500 text-white rounded cursor-pointer hover:bg-fuchsia-600 transition-colors"
        >
          Добавить
        </button>
      </div>
    </form>
  );
}
