import { useState } from 'react';
import './App.css';
import Recebe from './assets/RecObjs.jsx';
import { PessoaProvider } from './context/PessoaContext.jsx';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Detail from './pages/Detail.jsx';
import Team from './pages/Team.jsx';
import Task from './assets/Task.jsx';
import API from './assets/Api.jsx';

function App() {
  const [pess, setPess] = useState([
    { id: 1, nome: 'Luiz', idade: 25, desc: 'Programador Full Stack' },
    { id: 2, nome: 'Maria', idade: 30, desc: 'Analista de Sistemas' },
    { id: 3, nome: 'João', idade: 20, desc: 'Estudante de TI' },
    { id: 4, nome: 'Ana', idade: 28, desc: 'Designer Gráfico' }
  ]);

  return (
    <PessoaProvider>
        <div className="bg-slate-800 text-white h-screen p-10">
          <h1 className='text-center'>Lista de tarefas</h1>
          <Routes>
            <Route path="/" element={<Task pess={pess} />} />
            <Route path="/detail" element={<Detail />} />
            <Route path="/team/:teamId" element={<Team />} />
          </Routes>
          <Recebe />
          <API />
        </div>
    </PessoaProvider>
  );
}
export default App;
