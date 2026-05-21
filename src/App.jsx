import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import HomePage from './pages/HomePage';
import tasks from './data.js';
import CreateTaskForm from './components/CreateTaskForm';
import EditForm from './components/EditForm';


const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element ={<HomePage data={tasks}/>} />
        <Route path='create' element ={<CreateTaskForm />}/>
        <Route path='/edit/:ID' element ={<EditForm />}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
