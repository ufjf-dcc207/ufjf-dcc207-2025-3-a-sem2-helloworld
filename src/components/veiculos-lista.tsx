import '../styles/Veiculos-lista.css'
import VeiculosCard, {type VeiculosProps } from './Veiculos-cards'
import DataVeiculos from '../data/veiculos.json'
import { VeiculosFiltro } from './Veiculos-Filtro'  
import { useState, useMemo } from 'react'
import VeiculosBusca from './Veiculos-Busca'
import ModalDetalhes, { type ReservaInfo } from './ModalDetalhes';


interface FiltroState {
  categoria: string;
  precoMax: number;
  disponivel: boolean;
  busca: string;
}

export default function VeiculosLista() {
  const veiculos = DataVeiculos as VeiculosProps[];
  
  
   //atualiza o termo de busca
   const handleBuscar = (busca: string) => {
    setFiltros(prev => ({ ...prev, busca }));
  };

  const [filtros, setFiltros] = useState<FiltroState>({
    categoria: 'todos',
    precoMax: 1000,
    disponivel: false,
    busca: '',
  });

  const [veiculoModal, setVeiculoModal] = useState<VeiculosProps | null>(null);

  //atualiza os filtros
  const handleFiltrar = (novosFiltros: Partial<FiltroState>) => {
    setFiltros(prev => ({ ...prev, ...novosFiltros }));
  };

  const limparFiltros = () => {
    setFiltros({
      categoria: 'todos',
      precoMax: 1000,
      disponivel: false,
      busca: '',
    });
  };

  const abrirModalDetalhes = (veiculo: VeiculosProps) => {
    setVeiculoModal(veiculo);
  };

   const fecharModalDetalhes = () => {
    setVeiculoModal(null);
  };

  const processarReserva = (reservaInfo: ReservaInfo) => {
    
    alert(`
      Reserva realizada com sucesso!
      
      Veículo: ${reservaInfo.veiculoNome}
      Período: ${reservaInfo.dataInicio} até ${reservaInfo.dataFim}
      Dias: ${reservaInfo.dias}
      Total: R$ ${reservaInfo.precoTotal.toFixed(2)}
      
      Obrigado por escolher a AlugaFácil.com!
    `);
    
    fecharModalDetalhes();
  };
  
  // useMemo: otimização - recalcula veículos filtrados apenas quando veiculos ou filtros mudam
  const veiculosFiltrados = useMemo(() => {
    return veiculos.filter(veiculo => {
   
      if (filtros.categoria !== 'todos' && veiculo.categoria !== filtros.categoria) {
        return false;
      }
      
  
      if (veiculo.preco > filtros.precoMax) {
        return false;
      }
      
      if (filtros.disponivel && veiculo.disponivel === 0) {
        return false;
  
      }
      if (filtros.busca) {
        const buscaLower = filtros.busca.toLowerCase();
        if (
          !veiculo.nome.toLowerCase().includes(buscaLower) &&
          !veiculo.categoria.toLowerCase().includes(buscaLower)
        ) {
          return false;
        }
      }
      return true; //Se passou por todos os filtros, inclui no resultado
    });
  }, [veiculos, filtros]);
 

   return (
    <section className="Veiculos-lista">
      <h2>Nossos Veículos</h2>
      
      <div className="controles-busca">
         <VeiculosBusca 
          veiculos={veiculos} 
          onBuscar={handleBuscar}
          valorBusca={filtros.busca}
        />
        <VeiculosFiltro
          onFiltrar={handleFiltrar}
          filtrosAtuais={filtros}
          onLimparFiltros={limparFiltros}
        />
      </div>

      {veiculosFiltrados.length === 0 ? (
        <div className="sem-resultados">
          <p>Nenhum veículo encontrado com os filtros aplicados.</p>
          <button onClick={limparFiltros} className="btn-limpar-todos">
            Limpar todos os filtros
          </button>
        </div>
      ) : (
        <div className="Veiculos-grid">
          {veiculosFiltrados.map((v) => (
            <VeiculosCard 
              key={v.id} 
              {...v} 
              onVerDetalhes={() => abrirModalDetalhes(v)}
            />
          ))}
        </div>
      )}
      
      <div className="contador-resultados">
        {veiculosFiltrados.length} de {veiculos.length} veículos
      </div>

      <ModalDetalhes
        veiculo={veiculoModal}
        onClose={fecharModalDetalhes}
        onReservar={processarReserva}
      />
    </section>
  );
}
