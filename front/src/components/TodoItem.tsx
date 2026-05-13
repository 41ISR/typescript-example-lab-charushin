import type { ITodoItem } from "../App"


interface ITodoItemProps extends ITodoItem {
    handleDelete: (id: number) => void
    handleChangeCheckbox: (id: number) => void
}


export const TodoItem = ({id, title, checkbox, handleDelete, handleChangeCheckbox}: ITodoItemProps) => {
    return (
        <ul className="todo-list">
        <li className="todo-item">
          <input
            type="checkbox"
            className="todo-checkbox"
            checked={checkbox}
            onClick={() => handleChangeCheckbox(id)}
          />
          <span className="todo-text">
            {title}
          </span>
          <button className="btn btn-delete" onClick={() => handleDelete(id)}>
            Удалить
          </button>
        </li>
      </ul>
    )
}
