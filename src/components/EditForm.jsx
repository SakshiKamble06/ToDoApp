import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const EditForm = () => {
    const{ID}=useParams()
    const[task,setTasks]=useState()
     const [title,setTitle]=useState()
    const [description,setDescription]=useState()
    const [isCompleted,setIsCompleted]=useState(false)

    const navigate=useNavigate()


    function handleFormUpdate(e){
        e.preventDefault();

        const tasks=getFromLocal()
        const index=tasks.findIndex((t)=>t.id==ID)
        if(index==-1){
            alert("Task not Found")
        }else{
            tasks[index].title=title,
            tasks[index].description=description,
            tasks[index].isCompleted=isCompleted
            localStorage.setItem("ToDoTask",JSON.stringify(tasks))
            
        }

        navigate('/')


    }

    function getFromLocal(){
        return JSON.parse(localStorage.getItem("ToDoTask"))
    }

    function fetchTask(){
       const tasks=getFromLocal()
        const TASK=tasks.find((t)=>t.id==ID)
        setTasks(TASK)
        setTitle(TASK.title)
        setDescription(TASK.description)
        setIsCompleted(TASK.isCompleted)
    }

    useEffect(()=>{
        fetchTask()
    },[])
  return (
    <>
<div className="container mt-5">

    <div className="card shadow-lg p-4 rounded">

        <h3 className="text-center text-warning mb-4"> Edit Task</h3>

        <form onSubmit={handleFormUpdate}>

            <div className="mb-3">
                <label className="form-label fw-semibold">Title</label>
                <input type="text" className="form-control shadow-sm"
                    value={title}
                    onChange={(e)=>setTitle(e.target.value)} />
            </div>

            <div className="mb-3">
                <label className="form-label fw-semibold">Description</label>
                <input type="text" className="form-control shadow-sm"
                    value={description}
                    onChange={(e)=>setDescription(e.target.value)} />
            </div>

            <div className="mb-3">
                <label className="form-label fw-semibold">Status</label>
                <select className="form-select shadow-sm"
                    value={isCompleted}
                    onChange={(e)=>setIsCompleted(e.target.value === "true")}>
                    <option value={false}> In Progress</option>
                    <option value={true}> Completed</option>
                </select>
            </div>

            <div className="d-flex justify-content-between">
                <button type="submit" className="btn btn-warning px-4 shadow">
                     Update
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

export default EditForm