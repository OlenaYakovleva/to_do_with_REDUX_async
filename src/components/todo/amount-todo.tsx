import { memo } from "react";

interface AmountTodoProps {
  count: number;
}

export const AmontTodo = memo(({ count }: AmountTodoProps) => {
  return (
    <div className="mb-5 text-fuchsia-800 text-2xl">
      Задач: <span>{count}</span>
    </div>
  );
});
