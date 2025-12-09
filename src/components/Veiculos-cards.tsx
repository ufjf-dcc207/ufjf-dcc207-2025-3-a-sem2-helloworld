import '../styles/Veiculos-cards.css'

export interface VeiculosProps {
  id: number;
  nome: string;
  categoria: string;
  preco: number;
  imagem: string;
  disponivel: number;
  assentos: number;
  bagagem: number;
  onVerDetalhes?: () => void;//NOVO
}

export default function VeiculosCard({ 
  nome,
  categoria, 
  preco, 
  imagem, 
  disponivel, 
  assentos, 
  bagagem,
  onVerDetalhes //NOVO;
}: VeiculosProps) {
  const Disponivel = disponivel > 0;

  return (
    <div className={`Veiculos-cards ${Disponivel ? '' : 'NaoDisponivel'}`}>
      <img src={imagem} alt={nome} className="ImagemVeiculo" />
      <h3>{nome}</h3>
      <p className="categoria">{categoria}</p>
      <p className="assentos">{assentos} assentos | {bagagem} malas</p>

      {Disponivel ? (
        <>
          <p className="preco">R$ {preco}/dia</p>
          <p className="disponivel">{disponivel} unidade{disponivel > 1 ? 's' : ''} disponíve{disponivel > 1 ? 'is' : 'l'}</p>
          <button className="btn-secondario" onClick={onVerDetalhes}>Detalhes</button> 
        </>
      ) : (
        <p className="indisponivel">Indisponível</p>
      )}
    </div>
  )
}
