import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import './App.css'
import { TodoItem } from './components/TodoItem'
import { Form } from './components/Form'


export interface ITodoItem {
  id: number,
  title: string,
  checkbox: boolean
}
export interface IData {
  title: string,
  checkbox: boolean
}

type FilterType = 'all' | 'active' | 'completed'

export const App = () => {
    const [data, setData] = useState<IData>({
    title:"",
    checkbox: true,
  })

const [todoitem, setTodoitem] = useState<ITodoItem[]>([])
const [filter, setFilter] = useState<FilterType>('all')

  const handleFormChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
  const {name, value} = e.target

  setData(prev => ({
    ...prev,
    [name]: value
  }))
}  

const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault()
  if (!data.title.trim()) return
  const todoitem: ITodoItem = {
    id: Date.now(),
    title: data.title,
    checkbox: false,}
  setTodoitem(old => [...old, todoitem])
  setData({title: "", checkbox: true})
}

const handleChangeCheckbox = (id: number) => {
  setTodoitem(prev => prev.map(el => el.id === id ? {...el, checkbox: !el.checkbox } : el) ) 
  
}


const handleDelete = (id: number) => {
  setTodoitem(prev => prev.filter((el) => el.id !== id))
}


useEffect(() => {
  const saved = localStorage.getItem('todos')
  if (saved) {
    setTodoitem(JSON.parse(saved))
  }
}, [])

useEffect(() => {
  localStorage.setItem('todos', JSON.stringify(todoitem))
}, [todoitem])

const filteredTodos = () => {
  if (filter === 'active') {
    return todoitem.filter(el => !el.checkbox)
  }
  if (filter === 'completed') {
    return todoitem.filter(el => el.checkbox)
  }
  return todoitem
}


  return (
      <div className="app-container">
      <h1 className="app-title">Мои задачи</h1>
      
      {/* Форма добавления задачи */}
      <Form handleFormChange={handleFormChange} handleSubmit={handleSubmit} data={data}/>
      {/* <div className="todo-form">
        <input
          type="text"
          className="todo-input"
          placeholder="Введите новую задачу..."
        />
        <button type="button" className="btn btn-add">
          Добавить
        </button>
      </div> */}
      
      {/* Кнопки фильтрации */}
      <div className="filter-buttons">
        <button className={`btn btn-filter ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
          Все
        </button>
        <button className={`btn btn-filter ${filter === 'active' ? 'active' : ''}`} onClick={() => setFilter('active')}>
          Активные
        </button>
        <button className={`btn btn-filter ${filter === 'completed' ? 'active' : ''}`} onClick={() => setFilter('completed')}>
          Завершённые
        </button>
      </div>
      
      {/* Список задач */}
      {filteredTodos().map((el) => <TodoItem key={el.id} handleDelete={handleDelete} {...el} handleChangeCheckbox={handleChangeCheckbox}/>)}
      {/* <ul className="todo-list">
        <li className="todo-item">
          <input
            type="checkbox"
            className="todo-checkbox"
          />
          <span className="todo-text">
            Изучить React Hooks
          </span>
          <button className="btn btn-delete">
            Удалить
          </button>
        </li>
        
        <li className="todo-item">
          <input
            type="checkbox"
            className="todo-checkbox"
            checked
            readOnly
          />
          <span className="todo-text completed">
            Прочитать документацию
          </span>
          <button className="btn btn-delete">
            Удалить
          </button>
        </li>
        
        <li className="todo-item">
          <input
            type="checkbox"
            className="todo-checkbox"
          />
          <span className="todo-text">
            Создать Todo-приложение
          </span>
          <button className="btn btn-delete">
            Удалить
          </button>
        </li>
      </ul> */}
    </div>
  )
}

// todos.map(el => el === id ? {...el} : el) 
