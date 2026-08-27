import { useState } from 'react'

export default function App() {
  const [opcoes, setOpcoes] = useState([
    { id: 1, nome: 'Inteligência Artificial no Dia a Dia', votos: 0 },
    { id: 2, nome: 'Energias Renováveis e Sustentabilidade', votos: 0 },
    { id: 3, nome: 'Exploração Espacial e Robótica', votos: 0 },
    { id: 4, nome: 'Biotecnologia e Saúde Humana', votos: 0 }
  ])

  const votar = (id) => {
    setOpcoes(
      opcoes.map((opcao) =>
        opcao.id === id ? { ...opcao, votos: opcao.votos + 1 } : opcao
      )
    )
  }

  const reiniciarVotacao = () => {
    const confirmou = window.confirm(
      'Tem certeza de que deseja reiniciar todos os votos da votação?'
    )
    if (confirmou) {
      setOpcoes(opcoes.map((opcao) => ({ ...opcao, votos: 0 })))
    }
  }

  const totalVotos = opcoes.reduce((acc, item) => acc + item.votos, 0)

  const obterStatus = () => {
    if (totalVotos === 0) return null

    const maxVotos = Math.max(...opcoes.map((o) => o.votos))
    const vencedores = opcoes.filter((o) => o.votos === maxVotos)

    if (vencedores.length > 1) {
      return {
        empate: true,
        texto: `Empate entre: ${vencedores.map((v) => v.nome).join(' e ')} (${maxVotos} votos)`
      }
    }

    return {
      empate: false,
      texto: `Tema vencendo: ${vencedores[0].nome} (${maxVotos} votos)`
    }
  }

  const status = obterStatus()

  return (
    <div className="container">
      <h2>Votação - Feira de Ciências</h2>

      {totalVotos === 0 ? (
        <div className="orientacao">
          <p>Selecione um dos temas abaixo para iniciar a votação da turma.</p>
        </div>
      ) : (
        <div className={`status-vencendo ${status?.empate ? 'empate' : ''}`}>
          {status?.texto}
        </div>
      )}

      <div className="opcoes-list">
        {opcoes.map((item) => {
          const percentual =
            totalVotos > 0 ? ((item.votos / totalVotos) * 100).toFixed(1) : 0

          return (
            <div key={item.id} className="opcao-card">
              <div className="opcao-header">
                <span className="opcao-titulo">{item.nome}</span>
                <button type="button" onClick={() => votar(item.id)}>
                  Votar
                </button>
              </div>

              <div>
                <small>
                  Votos: {item.votos} ({percentual}%)
                </small>
              </div>

              <div className="progresso-container">
                <div
                  className="progresso-barra"
                  style={{ width: `${percentual}%` }}
                ></div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="total-votos">
        Total Geral de Votos: {totalVotos}
      </div>

      <button
        type="button"
        className="btn-reiniciar"
        onClick={reiniciarVotacao}
      >
        Reiniciar votação
      </button>
    </div>
  )
}