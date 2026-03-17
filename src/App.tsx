import './App.css'
import { Route, Routes } from 'react-router-dom'
import TodoListing from './TodoListing'
import AddTodo from './AddTodo'

function App() {

  return (
    <>
    <Routes>
      <Route path='todo-listing' element={<TodoListing />} />
      <Route path='add-todo' element={<AddTodo />} />
    </Routes>
    </>
  )
}

export default App
