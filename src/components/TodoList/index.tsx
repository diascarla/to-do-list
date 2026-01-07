import { useContext } from "react";
import { themeConfig } from "../../contexts/theme";
import { ThemeContext } from "../../contexts/ThemeContext";
import type { Todo } from "../../hooks/useTodo";
import IconCheck from "/images/icon-check.svg";
import IconCross from "/images/icon-cross.svg";

interface TodoListProps {
  todoList: Todo[];
  toggleTodoCompleted: (id: number) => void;
  setFilter: (filter: "all" | "active" | "completed") => void;
  filter: "all" | "active" | "completed";
  clearCompleted: () => void;
  removeTodo: (id: number) => void;
}

const TodoList = ({
  todoList,
  toggleTodoCompleted,
  setFilter,
  filter,
  clearCompleted,
  removeTodo,
}: TodoListProps) => {
  const { theme } = useContext(ThemeContext);

  return (
    <>
      <div className={`${themeConfig[theme].todo.backgroundColor} rounded-md`}>
        <ul>
          {todoList.map((todo) => (
            <li
              key={todo.id}
              className={`p-6 border-b ${themeConfig[theme].todo.borderColor} flex justify-between`}
            >
              <div className="flex items-center gap-4">
                <span className="w-6 h-6 rounded-full hover:bg-[linear-gradient(to_right,hsl(192,100%,67%),hsl(280,87%,65%))] hover:p-1 flex justify-center items-center">
                  <button
                    onClick={() => toggleTodoCompleted(todo.id)}
                    className={`w-full h-full border ${
                      themeConfig[theme].todo.borderColor
                    } rounded-full cursor-pointer ${
                      themeConfig[theme].todo.backgroundColor
                    } ${
                      todo.completed
                        ? "bg-[linear-gradient(to_right,hsl(192,100%,67%),hsl(280,87%,65%))]"
                        : ""
                    }`}
                  >
                    {todo.completed && (
                      <img
                        src={IconCheck}
                        alt="ícone de marcado"
                        className="h-2 w-2 m-auto"
                      />
                    )}
                  </button>
                </span>

                <p
                  className={`${themeConfig[theme].todo.textColor} ${
                    todo.completed ? "line-through opacity-50" : ""
                  }`}
                >
                  {todo.text}
                </p>
              </div>

              <button
                onClick={() => removeTodo(todo.id)}
                className={`cursor-pointer ${themeConfig[theme].todo.backgroundColor} `}
              >
                <img
                  src={IconCross}
                  alt="ícone para excluir item"
                  className="h-4 w-4 m-auto"
                />
              </button>
            </li>
          ))}
        </ul>

        <div
          className={`text-sm flex justify-between p-4 ${themeConfig[theme].layout.textColor}`}
        >
          <p>{todoList.length} items total</p>
          <div className="gap-4 hidden sm:flex">
            <button
              className={`${filter === "all" ? "text-bright-blue" : ""} ${
                theme === "dark"
                  ? "hover:text-neutral-very-light-grayish-blue"
                  : "hover:text-neutral-very-dark-blue"
              }`}
              onClick={() => setFilter("all")}
            >
              All
            </button>
            <button
              className={`${filter === "active" ? "text-bright-blue" : ""}
                  cursor-pointer ${
                    theme === "dark"
                      ? "hover:text-neutral-very-light-grayish-blue"
                      : "hover:text-neutral-very-dark-blue"
                  }`}
              onClick={() => setFilter("active")}
            >
              Active
            </button>
            <button
              className={`${filter === "completed" ? "text-bright-blue" : ""}
                  cursor-pointer ${
                    theme === "dark"
                      ? "hover:text-neutral-very-light-grayish-blue"
                      : "hover:text-neutral-very-dark-blue"
                  }`}
              onClick={() => setFilter("completed")}
            >
              Completed
            </button>
          </div>

          <button
            className={`cursor-pointer ${
              theme === "dark"
                ? "hover:text-neutral-very-light-grayish-blue"
                : "hover:text-neutral-very-dark-blue"
            }`}
            onClick={clearCompleted}
          >
            Clear Selected
          </button>
        </div>
      </div>

      <div
        className={`${themeConfig[theme].todo.backgroundColor}
      flex justify-center gap-5 py-4 rounded-md mt-4 ${themeConfig[theme].layout.textColor} sm:hidden`}
      >
        <button
          className={`${
            filter === "all" ? "text-bright-blue" : ""
          } text-bright-blue ${
            theme === "dark"
              ? "hover:text-neutral-very-light-grayish-blue"
              : "hover:text-neutral-very-dark-blue"
          }`}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={`${
            filter === "active" ? "text-bright-blue" : ""
          } cursor-pointer ${
            theme === "dark"
              ? "hover:text-neutral-very-light-grayish-blue"
              : "hover:text-neutral-very-dark-blue"
          }`}
          onClick={() => setFilter("active")}
        >
          Active
        </button>
        <button
          className={`${
            filter === "completed" ? "text-bright-blue" : ""
          } cursor-pointer ${
            theme === "dark"
              ? "hover:text-neutral-very-light-grayish-blue"
              : "hover:text-neutral-very-dark-blue"
          }`}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>
    </>
  );
};

export default TodoList;
