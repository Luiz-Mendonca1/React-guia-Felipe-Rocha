import React, { useState, useEffect } from 'react';
import AddTask from './AddTask';
import { useNavigate } from 'react-router-dom';
import { usePessoa } from '../context/PessoaContext.jsx';

function Task({ pess }) {
    const [list, setList] = useState(() => {
        const saved = localStorage.getItem('tasks');
        return saved ? JSON.parse(saved) : [];
    });
    const { setPessoaSelecionada } = usePessoa();
    const navigate = useNavigate();

    const addTaskToList = (task) => {
        const newList = [...list, task];
        setList(newList);
        localStorage.setItem('tasks', JSON.stringify(newList));
    };

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(list));
    }, [list]);

    return (
        <div className='content-center bg-slate-800 rounded-lg ml-[35%] mr-[35%]'>
            <AddTask onAddTask={addTaskToList} />
            <ul className='text-white text-center'>
                {list.map((item, index) => (
                    <li key={index} className='bg-slate-900 m-0.5'>{item}</li>
                ))}
            </ul>
            <div>
                <h2>Pessoas:</h2>
                {pess.map((pessoa) => (
                    <div
                        onClick={() => {
                            setPessoaSelecionada(pessoa);
                            navigate('/detail');
                        }}
                        className='bg-slate-700 cursor-pointer  hover:bg-slate-600 m-1 p-1 rounded'
                        key={pessoa.id}
                    >
                        {pessoa.nome} 
                    </div>
                ))}
                <ul>
                    {pess.map((pessoa) => (
                        <li key={pessoa.id}>
                            {pessoa.nome} - {pessoa.idade} anos
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default Task;