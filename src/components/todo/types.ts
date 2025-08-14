export interface Todo {
  id?: string;
  text: string;
  completed: boolean;
}

export type ReducerTodos =
  | { type: "init"; payload: Todo[] }
  | { type: "add"; payload: Todo }
  | { type: "update"; payload: { id: string; text: string } }
  | { type: "remove"; payload: { id: string } }
  | { type: "toggle"; payload: { id: string } };

export type FilterType = "all" | "completed" | "not-completed";
