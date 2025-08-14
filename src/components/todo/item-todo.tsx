import type { Todo } from "./types";
import { memo, useState } from "react";
import { Modal } from "../modal/modal";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store";

import { fetchUpdateTodo, fetchRemoveTodo, fetchToggleTodo } from "../../store/slices/todosSlice";

interface ItemTodoProps {
  todo: Todo;
}

export const ItemTodo = memo(
  ({ todo }: ItemTodoProps) => {
    const [openModalDelete, setOpenModalDelete] = useState(false);
    const [openModalUpdate, setOpenModalUpdate] = useState(false);
    const [text, setText] = useState(todo.text);

    const dispatch = useDispatch<AppDispatch>();
    const styleItem = todo.completed ? "bg-red-200" : "bg-green-200";
    return (
      <>
        {openModalDelete && (
          <Modal onClose={() => setOpenModalDelete(false)}>
            <p className="text-fuchsia-800 my-5">
              Вы уверены, что хотите удалить задачу?
            </p>
            <div className="flex gap-2 justify-end">
              <button
                className="text-fuchsia-800 hover:text-fuchsia-600 transition-colors cursor-pointer p-2 border border-fuchsia-200 rounded"
                onClick={() => { dispatch(fetchRemoveTodo(todo.id!)); 
                  setOpenModalDelete(false)} }
              >
                Да
              </button>
              <button
                className="text-fuchsia-800 hover:text-fuchsia-600 transition-colors cursor-pointer p-2 border border-fuchsia-200 rounded"
                onClick={() => {
                  setOpenModalDelete(false)
                }}
              >
                Нет
              </button>
            </div>
          </Modal>
        )}
        {openModalUpdate && (
          <Modal onClose={() => setOpenModalUpdate(false)}>
            <p className="text-fuchsia-800 my-5">Оновлення задачі:</p>
            <input
              className="w-full p-2 border border-gray-300 rounded mb-5 focus:outline-none focus:border-fuchsia-500 transition-colors placeholder:text-gray-400"
              value={text}
              onChange={(e) => setText(e.target.value)}
              type="text"
            />
            <div className="flex gap-2 justify-end">
              <button
                className="text-fuchsia-800 hover:text-fuchsia-600 transition-colors cursor-pointer p-2 border border-fuchsia-200 rounded"
                onClick={() => {
                  dispatch(fetchUpdateTodo({ id: todo.id!, text }));
                  setOpenModalUpdate(false);
                }}
              >
                Оновити
              </button>
              <button
                className="text-fuchsia-800 hover:text-fuchsia-600 transition-colors cursor-pointer p-2 border border-fuchsia-200 rounded"
                onClick={() => setOpenModalUpdate(false)}
              >
                Нет
              </button>
            </div>
          </Modal>
        )}
        <div
          className={`flex  items-center p-2 border border-gray-300 rounded ${styleItem}`}
        >
          <input
            type="checkbox"
            className="mr-2 w-4 h-4 cursor-pointer accent-fuchsia-600"
            checked={todo.completed}
            onChange={() => {
              dispatch(fetchToggleTodo({ id: todo.id!, completed: !todo.completed }));
            } }
          />
          <span className="text-fuchsia-800 ">{todo.text}</span>
          <div className="flex gap-2 ml-auto">
            |
            <button
              className="text-fuchsia-800 hover:text-fuchsia-600 transition-colors ml-auto cursor-pointer"
              onClick={() => setOpenModalUpdate(true)}
            >
              Обновить
            </button>
            |
            <button
              className="text-fuchsia-800 hover:text-fuchsia-600 transition-colors ml-auto cursor-pointer"
              onClick={() => setOpenModalDelete(true)}
            >
              Удалить
            </button>
            |
          </div>
        </div>
      </>
    );
  }
);
