import TodoListItem from "./TodoListItem";

function TodoList({ list, setList }) {
  return (
    <div className="todo_list">
      <ul className="todo_list__list">
        {list.map((item) => {
          return <TodoListItem key={item.id} data={item} setList={setList} />;
        })}
      </ul>
    </div>
  );
}

export default TodoList;
