import "./styles/globals.css";
import TodoHeader from "./components/TodoHeader";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { TodoContainer } from "./components/todoContainer";
import { useTodo } from "./hooks/useTodo";

function App() {
  const { addTodo, toggleTodoCompleted, filteredTodo, setFilter, filter, clearCompleted, removeTodo } = useTodo();


  return (
    <TodoContainer>
      <TodoHeader />
      <TodoForm addTodo={addTodo} />
      <TodoList
        todoList={filteredTodo}
        toggleTodoCompleted={toggleTodoCompleted}
        setFilter={setFilter}
        filter={filter}
        clearCompleted={clearCompleted}
        removeTodo={removeTodo}
      />
    </TodoContainer>
  );
}

export default App;
