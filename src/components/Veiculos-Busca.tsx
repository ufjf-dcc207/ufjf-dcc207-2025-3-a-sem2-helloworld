import { useState, useEffect } from 'react';
import '../styles/Veiculos-Busca.css';

interface BuscaProps {
  veiculos: Array<{ id: number; nome: string; categoria: string }>;
  onBuscar: (termo: string) => void;
  valorBusca: string;
}

export default function VeiculosBusca({ veiculos, onBuscar, valorBusca }: BuscaProps) {
  const [termoBusca, setTermoBusca] = useState(valorBusca);
  const [sugestoes, setSugestoes] = useState<string[]>([]);

  // Sincroniza estado local com valor do pai
  useEffect(() => {
    setTermoBusca(valorBusca);
  }, [valorBusca]);


  useEffect(() => {
    if (termoBusca.length < 2) {  // Se termo muito curto, limpa sugestões
      setSugestoes([]);
      return;
    }

     const sugestoesEncontradas = veiculos
      .filter(v => 
        v.nome.toLowerCase().includes(termoBusca.toLowerCase()) ||
        v.categoria.toLowerCase().includes(termoBusca.toLowerCase())
      )
      .map(v => v.nome)
      .slice(0, 5); //limite de 5 sugestões

    setSugestoes(sugestoesEncontradas);
  }, [termoBusca, veiculos]);

  useEffect(() => {
    const timer = setTimeout(() => {
      onBuscar(termoBusca);
    }, 300);

    return () => clearTimeout(timer);
  }, [termoBusca, onBuscar]);

   return (
    <div className="busca-container">
      <input
        type="text"
        placeholder="Buscar veículo ou categoria..."
        value={termoBusca}
        onChange={(e) => setTermoBusca(e.target.value)}
        className="busca-input"
      />
      
      {termoBusca && (
        <button 
          className="btn-limpar-busca"
          onClick={() => {
            setTermoBusca('');
            onBuscar('');
          }}
        >
          X
        </button>
      )}
      
      {sugestoes.length > 0 && (
        <div className="sugestoes-lista">
          {sugestoes.map((sugestao, index) => (
            <div
              key={index}
              className="sugestao-item"
              onClick={() => {
                setTermoBusca(sugestao);
                onBuscar(sugestao);
                setSugestoes([]);
              }}
            >
              {sugestao}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}