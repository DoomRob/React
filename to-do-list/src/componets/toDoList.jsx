import { useState } from 'react';

function ToDoList() {

    const [tasks, setTasks] = useState(["Sample Task 1", "Sample Task 2"]);
    const [newTask, setNewTask] = useState("");

    function handleInputChange(event) {
        setNewTask(event.target.value);
    }

    function handleAddTask() {
        if (newTask.trim() !== '') {
            setTasks([...tasks, newTask.trim()]);
            setNewTask('');
        }
    }

    function handleDeleteTask(index) {
        const updatedTasks = tasks.filter((_, i) => i !== index);
        setTasks(updatedTasks);
    }

    function handleEditTask(index, newTask) {
        const updatedTasks = tasks.map((task, i) => (i === index ? newTask : task));
        setTasks(updatedTasks);
    }

  return (
    <div className="To-Do-List">
      <h1>To-Do List</h1>

        <div>
            <input type="text" placeholder='Create a new task' value={newTask} onChange={handleInputChange}/>
            <button className = "Add-Button" onClick={handleAddTask}>Add Task</button>
        </div>

        <ol>
            {tasks.map((task, index) => (
                <li key={index}>
                    <span className='text'>{task}</span>
                    <button className = "Delete-Button" onClick={() => handleDeleteTask(index)}>Delete</button>  
                    <button className = "Edit-Button" onClick={() => {
                        const editedTask = prompt('Edit task:', task);
                        if (editedTask !== null && editedTask.trim() !== '') {
                            handleEditTask(index, editedTask.trim());
                        }
                    }}>Edit</button>  
                </li>
            ))}
        </ol>     
    </div>
  );
}

export default ToDoList;