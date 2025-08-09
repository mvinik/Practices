import { useState } from "react";

const ToDo = () => {

    const [task, setTask] = useState('')
    const [tasks, setTasks] = useState([])

    const handleADD = () => {
      
            setTasks([...tasks, task])
            setTask('')
    
    }

    const handleREMOVE=(index)=>{
const newTasks=tasks.filter((_,i)=>i !== index)
setTasks([newTasks])
    }
    return (
        <>
            <div>
                <h1> ToDo List </h1>
                <div>
                    <input type="text"
                        placeholder="Assign a Task.."
                        value={task}
                        onChange={(e) => setTask(e.target.value)} />
                </div>
                <button onClick={handleADD}>ADD</button>
            </div>
            <div>
                <h1>Lists</h1>
                {
                    tasks.map((task, index) => (
                        <div key={index}>
                            <h1>{task}</h1> 
                            <button onClick={()=>handleREMOVE(index)}>REMOVE</button></div >

                            ))
}

                        </div>

        </>
            )
}
            export default ToDo;