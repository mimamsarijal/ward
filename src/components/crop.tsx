import React,{useState}from 'react';
export default function Tasklist() {
    const[tasks, sestTasks]=useState( [
        {id:"t1", text: "Buy milk"},
        {id: "t2", text: "Walk the dog"},
        {id: "t3", text: "Clean the room"}
    ] );
    return (
        <div>
        <h2>My Task</h2>
        <ul>
        {tasks.map(task=>(
            <li key={task.id}>
            {task.text}
            <button onClick={()=> sestTasks(tasks.filter(t => t.id !== task.id))}> delete
        </button>
            </li>
        ))}
        </ul>
        </div>
    );
}