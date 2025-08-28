import { useState } from 'react';

function AddTask({ onAddTask }) {
    const [task, setTask] = useState('');

    const handleInputChange = (e) => {
        setTask(e.target.value);
    };

    const handleAddClick = () => {
        if (task.trim() !== '') {
            onAddTask(task);
            setTask('');
        }
    };

    return (
        <div className="my-10 text-center text-white">
            <h1>Add Task</h1>
            <input
                type="text"
                placeholder="Digite sua tarefa"
                className="p-2 rounded-md"
                value={task}
                onChange={handleInputChange}
            />
            <button
                onClick={handleAddClick}
                className="bg-blue-500 p-2 rounded-md ml-2"
            >
                Adicionar
            </button>
        </div>
    );
}

export default AddTask;