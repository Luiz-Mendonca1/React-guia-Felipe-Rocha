import { createContext, useContext, useState } from 'react';

export const PessoaContext = createContext();

export function PessoaProvider({ children }) {
    const [pessoaSelecionada, setPessoaSelecionada] = useState(null);

    return (
        <PessoaContext.Provider value={{ pessoaSelecionada, setPessoaSelecionada }}>
            {children}
        </PessoaContext.Provider>
    );
}

export function usePessoa() {
    return useContext(PessoaContext);
}