import { useState, useEffect } from 'react';
import '../styles/ModalDetalhes.css';
import type { VeiculosProps } from './Veiculos-cards';

interface ModalDetalhesProps {
  veiculo: VeiculosProps | null;
  onClose: () => void;
  onReservar: (reservaInfo: ReservaInfo) => void;
}

export interface ReservaInfo {
  veiculoId: number;
  veiculoNome: string;
  dataInicio: string;
  dataFim: string;
  dias: number;
  precoTotal: number;
}

export default function ModalDetalhes({ veiculo, onClose, onReservar }: ModalDetalhesProps) {
  const [dataInicio, setDataInicio] = useState('');
  const [dataFim, setDataFim] = useState('');
  const [dias, setDias] = useState(1);
  const [erro, setErro] = useState('');


  // // useEffect para calcular dias automaticamente quando datas mudam
  useEffect(() => {
    if (dataInicio && dataFim) {
      const inicio = new Date(dataInicio);
      const fim = new Date(dataFim);
      //validação
      if (fim < inicio) {
        setErro('A data de fim não pode ser anterior à data de início');
        setDias(0);
        return;
      }
      
      // Cálculo da diferença em dias
      // Math.ceil arredonda para cima para incluir dias parciais
      const diff = Math.ceil((fim.getTime() - inicio.getTime()) / (1000 * 60 * 60 * 24))+1;
      setDias(diff);
      setErro('');
    }
  }, [dataInicio, dataFim]);

  if (!veiculo) return null;

  const precoTotal = dias * veiculo.preco;
  const hoje = new Date().toISOString().split('T')[0]; //Data atual no Formato YYYY-MM-DD

  const handleReservar = () => {

    const reservaInfo: ReservaInfo = {
      veiculoId: veiculo.id,
      veiculoNome: veiculo.nome,
      dataInicio,
      dataFim,
      dias,
      precoTotal,
    };

    onReservar(reservaInfo);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>x</button>
        
        <div className="modal-header">
          <h2>{veiculo.nome}</h2>
          <span className="modal-categoria">{veiculo.categoria}</span>
        </div>

        <div className="modal-body">
          <div className="modal-imagem-container">
            <img src={veiculo.imagem} alt={veiculo.nome} className="modal-imagem" />
            <div className="modal-status">
              {veiculo.disponivel > 0 ? (
                <span className="disponivel"> Disponível ({veiculo.disponivel} unidades)</span>
              ) : (
                <span className="indisponivel"> Indisponível</span>
              )}
            </div>
          </div>

          <div className="modal-info">
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Preço/dia:</span>
                <span className="info-value preco">R$ {veiculo.preco}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Assentos:</span>
                <span className="info-value">{veiculo.assentos}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Bagagem:</span>
                <span className="info-value">{veiculo.bagagem} malas</span>
              </div>
              <div className="info-item">
                <span className="info-label">Categoria:</span>
                <span className="info-value">{veiculo.categoria}</span>
              </div>
            </div>

            {veiculo.disponivel > 0 && (
              <div className="modal-reserva">
                <h3>Faça sua reserva</h3>
                
                <div className="datas-reserva">
                  <div className="data-input">
                    <label htmlFor="dataInicio">Data de Início:</label>
                    <input
                      type="date"
                      id="dataInicio"
                      value={dataInicio}
                      onChange={(e) => setDataInicio(e.target.value)}
                      min={hoje}
                    />
                  </div>
                  
                  <div className="data-input">
                    <label htmlFor="dataFim">Data de Fim:</label>
                    <input
                      type="date"
                      id="dataFim"
                      value={dataFim}
                      onChange={(e) => setDataFim(e.target.value)}
                      min={dataInicio || hoje}
                    />
                  </div>
                </div>

                {erro && <div className="erro-mensagem">{erro}</div>}

                <div className="resumo-reserva">
                  <div className="resumo-item">
                    <span>Dias de aluguel:</span>
                    <span>{dias} dia{dias !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="resumo-item">
                    <span>Preço por dia:</span>
                    <span>R$ {veiculo.preco}</span>
                  </div>
                  <div className="resumo-item total">
                    <span>Total:</span>
                    <span>R$ {precoTotal.toFixed(2)}</span>
                  </div>
                </div>

                <button 
                  className="btn-reservar"
                  onClick={handleReservar}
                  disabled={!dataInicio || !dataFim || !!erro}
                >
                  Confirmar Reserva
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}