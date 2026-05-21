import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

const HomePage = ({ data }) => {
    const [tasks, setTasks] = useState([])

    function saveToLocal(t){
        localStorage.setItem('ToDoTask', JSON.stringify(t))
    }

    function getFromLocal(){
        return JSON.parse(localStorage.getItem("ToDoTask"))
    }
    async function fetchData(){
            const getDataFromLocal = getFromLocal()
        if(getDataFromLocal){
                setTasks(getDataFromLocal)
        }else{
            setTasks(data)
             saveToLocal(data)
        }
    }


    useEffect(() => {
        fetchData()
    }, [])




    return (
       <>
<div className="container mt-4">

    
    <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-primary"> ToDo Dashboard</h2>
        <Link className='btn btn-primary shadow' to='/create'>
             Add New Task
        </Link>
    </div>

    <div className="card shadow-lg p-3 rounded">
        <table className="table table-hover text-center align-middle">

            <thead className="table-dark">
                <tr>
                    <th>#</th>
                    <th>Title</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th>Action</th>
                </tr>
            </thead>

            <tbody>
                {tasks.map((t, i) => (
                    <tr key={t.id}>
                        <td>{i + 1}</td>

                        <td className="fw-semibold">{t.title}</td>

                        <td className="text-muted">{t.description}</td>

                       
                        <td>
                            <span className={`badge px-3 py-2 ${t.isCompleted ? 'bg-success' : 'bg-warning text-dark'}`}>
                                {t.isCompleted ? " Completed" : " In Progress"}
                            </span>
                        </td>

                        <td>
                            <Link className='btn btn-sm btn-outline-success me-2' to={`/edit/${t.id}`}>
                                <FaRegEdit />
                            </Link>

                            <button className='btn btn-sm btn-outline-danger'
                                onClick={() => {
                                    const deleteTask = tasks.filter(task => task.id != t.id)
                                    setTasks(deleteTask)
                                    saveToLocal(deleteTask)
                                }}>
                                <MdDelete />
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>

        </table>
    </div>

</div>
</>
    )
}

export default HomePage