import { useState } from "react";
import Button from "../utilities/Button";

function TodoListItem({ data, setList }) {
  const [editData, setEditData] = useState(data.text);
  const [isEdit, setIsEdit] = useState(false);

  function handleChecked(checked) {
    setList((prev) =>
      prev.map((item) =>
        item.id === data.id ? { ...item, isComplete: checked } : item,
      ),
    );
  }
  function handleClickEdit(id) {
    if (editData !== "") {
      setList((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, text: editData } : item,
        ),
      );
      setIsEdit(false);
    }
  }

  function handleClickDelete(id) {
    setList((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <li className="todo_list_item">
      {isEdit ? (
        <>
          <textarea
            className="todo_list_item__edit_input"
            onChange={(e) => {
              setEditData(e.target.value.trim());
            }}
          >
            {data.text}
          </textarea>
          <div className="todo_list_item__button_group">
            <Button
              className="todo_list_item__save_button"
              onClick={() => handleClickEdit(data.id)}
              text="Save"
            />

            <Button
              className="todo_list_item__cancel_button"
              onClick={() => setIsEdit(false)}
              text="Cancel"
            />
          </div>
        </>
      ) : (
        <>
          <div>
            <input
              type="checkbox"
              className="todo_list_item__checkbox"
              defaultChecked={data.isComplete}
              onChange={(e) => handleChecked(e.target.checked)}
            />

            <span
              className={
                "todo_list_item__text" +
                (data.isComplete ? " todo_list_item__text--completed" : "")
              }
            >
              {data.text}
            </span>
          </div>
          <div className="todo_list_item__button_group">
            <Button
              className="todo_list_item__edit_button"
              onClick={() => setIsEdit(true)}
              text="Edit"
            />
            <Button
              className="todo_list_item__delete_button"
              onClick={() => handleClickDelete(data.id)}
              text="Delete"
            />
          </div>
        </>
      )}
    </li>
  );
}

export default TodoListItem;
