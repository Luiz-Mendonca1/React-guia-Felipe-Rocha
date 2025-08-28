import { usePessoa } from '../context/PessoaContext.jsx';

export default function Detail() {
    const { pessoaSelecionada } = usePessoa();

    if (!pessoaSelecionada) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white p-8">
                <h1 className="text-3xl font-bold mb-4">Nenhuma pessoa selecionada.</h1>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white p-8">
            <h1 className="text-3xl font-bold mb-4">Detalhes da Pessoa</h1>
            <div className="bg-slate-800 rounded-lg shadow-lg p-6 w-80 text-center">
                <p className="text-xl mb-2"><strong>Nome:</strong> {pessoaSelecionada.nome}</p>
                <p className="text-xl mb-2"><strong>Idade:</strong> {pessoaSelecionada.idade}</p>
                <p className="text-xl mb-2"><strong>Ocupação:</strong> {pessoaSelecionada.desc}</p>
            </div>
        </div>
    );
}