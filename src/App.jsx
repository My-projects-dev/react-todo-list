import { useState, useEffect } from "react";
import Total from "./components/Total";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";

function App() {
  const [list, setList] = useState([]);

  useEffect(() => {
    const storageList = localStorage.getItem("todoList");
    if (storageList && storageList.length > 0) {
      setList(JSON.parse(storageList));
    }
  }, []);

  useEffect(() => {
    if (list.length > 0) {
      localStorage.setItem("todoList", JSON.stringify(list));
    }
  }, [list]);

  return (
    <div className="app">
      <h1>TODO LIST</h1>
      <AddTodo setlist={setList} />
      <TodoList list={list} setList={setList} />
      <Total list={list} />
    </div>
  );
}

export default App;
