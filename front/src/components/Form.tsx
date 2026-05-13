import type { ChangeEvent, FormEvent } from "react"
import type { IData } from "../App"

interface IFormProps {
    data: IData,
    handleFormChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void,
      handleSubmit: (e: FormEvent<HTMLFormElement>) => void
}

export const Form = ({data, handleFormChange, handleSubmit}: IFormProps) => {
    return (
        <form className="todo-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="todo-input"
          name="title"
          placeholder="Введите новую задачу..."
          onChange={handleFormChange} value={data.title}
        />
        <button type="submit" className="btn btn-add">
          Добавить
        </button>
        </form>
    )
}
