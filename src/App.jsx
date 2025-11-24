
import { useEffect, useState } from 'react';
import { FaDeleteLeft } from "react-icons/fa6";
import { MdEdit } from "react-icons/md";

import './App.css'

function App() {
    const [item, setItem] = useState("")
    const [toDoList, setToDoList] = useState(() => {
        const localValue = localStorage.getItem("ITEMS")

        if (localValue == null) {
            return []
        }
    
       else {
        return JSON.parse(localValue)
    }

})
const [editId, setEditId] = useState([null])
const addItem = () => {
    if (!item.trim()) return;
    setToDoList([...toDoList, {
        id: crypto.randomUUID(),
        name: item,
        isFinished: false
    }])
    setItem("")
    document.getElementById('id1').focus()
}
useEffect(() => {
    localStorage.setItem("ITEMS", JSON.stringify(toDoList))
}, [toDoList])
const toggleTodo = (id) => {
    setToDoList(
        toDoList.map(todo => todo.id == id ? { ...todo, isFinished: !todo.isFinished } : todo)
    )
}
const deleteTask = (id) => {
    setToDoList(
        toDoList.filter(todo => todo.id !== id)
        
    )
}
const startEdit = (task) => {
    setEditId(task.id)
    setItem(task.name)
    document.getElementById("id1").focus()

}
const UpdateItem = () => {
    setToDoList(
        toDoList.map(todo => todo.id == editId ? { ...todo, name: item } : todo)
    )
    setEditId(null);
    setItem('');
    document.getElementById("taskInput").focus();
}

return (
    <>
        <input type="text" vlaue={item} id='id1'
            onChange={(e) => setItem(e.target.value)} />
        {editId ?
            <button onClick={UpdateItem}>Update</button> :
            <button onClick={addItem}>Add task</button>
        }
        <div>
            {toDoList.map((task) =>
                <div key={task.id}>
                    <input type="checkbox"
                        checked={task.isFinished}
                        onChange={() => toggleTodo(task.id)} />
                    {
                        task.isFinished ? (
                            <span>
                                <del>{task.name}</del>
                            </span>) :
                            (
                                <span>
                                    {task.name}
                                </span>
                            )

                    }
                    <button onClick={() => deleteTask(task.id)}><FaDeleteLeft /></button>
                    <button onClick={() => startEdit(task)}>< MdEdit /></button>
                </div>

            )
            }
        </div>
    </>

);

}

export default App
