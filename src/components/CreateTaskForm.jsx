import React, { useEffect, useState } from 'react'
import tasks from '../data'
import { useNavigate } from 'react-router-dom'

const CreateTaskForm = () => {
  const [title,setTitle]=useState()
  const [description,setDescription]=useState()
  const [tasks,setTasks]=useState([])
  const navigate=useNavigate()

  function handleTaskForm(e){
    e.preventDefault()
  
  const newTask={
    title:title,
    description:description,
    id:Date.now(),
    date:Date.now(),
    isCompleted:false
  }

  const allTasks=[...tasks,newTask]
  localStorage.setItem("ToDoTask",JSON.stringify(allTasks))
  navigate('/')
}

useEffect(()=>{
  const getFromLocal=JSON.parse(localStorage.getItem('ToDoTask'))
  setTasks(getFromLocal)
},[])
  

  return (
    <>
<div className="container mt-5">

    <div className="card shadow-lg p-4 rounded">

        <h3 className="text-center text-primary mb-4"> Create New Task</h3>

        <form onSubmit={handleTaskForm}>

            <div className="mb-3">
                <label className="form-label fw-semibold">Title</label>
                <input type="text" className="form-control shadow-sm"
                    onChange={(e)=>setTitle(e.target.value)} />
            </div>

            <div className="mb-3">
                <label className="form-label fw-semibold">Description</label>
                <input type="text" className="form-control shadow-sm"
                    onChange={(e)=>setDescription(e.target.value)} />
            </div>

            <div className="d-flex justify-content-between">
                <button type="submit" className="btn btn-success px-4 shadow">
                     Add Task
                </button>

                <button type="button" className="btn btn-secondary"
                    onClick={() => navigate('/')}>
                    Cancel
                </button>
            </div>

        </form>

    </div>

</div>
</>
  )
}

export default CreateTaskForm