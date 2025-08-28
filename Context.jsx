// Crie um contexto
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

// Use no App.jsx
<PessoaProvider>
  {/* suas rotas */}
</PessoaProvider>

// Para acessar em qualquer página
const { pessoaSelecionada, setPessoaSelecionada } = useContext(PessoaContext);