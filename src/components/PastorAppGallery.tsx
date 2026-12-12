import { useState } from 'react'

const screenshots = [
  {
    "file": "03-lista-participantes.png",
    "label": "Participantes",
    "description": "Lista de participantes com busca e indicadores de novos cadastros.",
    "alt": "Lista de participantes do PastorApp com registros de demonstração.",
    "width": 2880,
    "height": 1800
  },
  {
    "file": "03b-lista-filtros.png",
    "label": "Filtros",
    "description": "Filtros por situação, idade, período de cadastro e novos participantes.",
    "alt": "Painel de filtros aberto sobre a lista de participantes de demonstração.",
    "width": 2880,
    "height": 1800
  },
  {
    "file": "04-detalhe-participante.png",
    "label": "Detalhes",
    "description": "Informações do participante organizadas para consulta pela coordenação.",
    "alt": "Detalhe de participante com nome, contatos e endereço de exemplo.",
    "width": 2880,
    "height": 1800
  },
  {
    "file": "05-admin-coordenadores.png",
    "label": "Coordenação",
    "description": "Administração de coordenadores e da situação de seus acessos.",
    "alt": "Administração de coordenadores do PastorApp com contas de teste.",
    "width": 2880,
    "height": 1800
  },
  {
    "file": "06-historico-alteracoes.png",
    "label": "Histórico",
    "description": "Registro de alterações para acompanhar a movimentação dos cadastros.",
    "alt": "Histórico de alterações dos cadastros de demonstração do PastorApp.",
    "width": 2880,
    "height": 1800
  },
  {
    "file": "02-autocadastro.png",
    "label": "Autocadastro",
    "description": "Cadastro de participantes por formulário, com informações reunidas em um só lugar.",
    "alt": "Formulário de autocadastro do PastorApp no computador, com campos vazios.",
    "width": 2880,
    "height": 1800
  },
  {
    "file": "01-login.png",
    "label": "Acesso",
    "description": "Tela de entrada para os perfis que administram a pastoral.",
    "alt": "Tela de acesso do PastorApp no computador, sem credenciais preenchidas.",
    "width": 2880,
    "height": 1800
  },
  {
    "file": "02c-autocadastro-celular.png",
    "label": "Cadastro no celular",
    "description": "O formulário de cadastro também se adapta à tela do celular.",
    "alt": "Formulário de autocadastro do PastorApp em tela de celular, com campos vazios.",
    "width": 1170,
    "height": 1992
  },
  {
    "file": "01b-login-celular.png",
    "label": "Acesso no celular",
    "description": "Acesso ao PastorApp em uma interface adaptada para celular.",
    "alt": "Tela de acesso do PastorApp no celular, sem credenciais preenchidas.",
    "width": 1170,
    "height": 1992
  }
]

export default function PastorAppGallery() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const selected = screenshots[selectedIndex]
  const source = `/captures/pastorapp/${selected.file}`

  return (
    <div className="pastor-gallery">
      <figure className="capture-window" id="pastorapp-capture">
        <div className="capture-chrome" aria-hidden="true">
          <span className="capture-dots"><i/><i/><i/></span>
          <span>PastorApp · {selected.label}</span>
        </div>
        <a className="capture-link capture-stage" href={source} target="_blank" rel="noopener noreferrer"
          aria-label={`Ampliar: ${selected.label} (abre em nova aba)`}>
          <img key={source} src={source} width={selected.width} height={selected.height}
            loading="lazy" decoding="async" alt={selected.alt}/>
        </a>
        <figcaption aria-live="polite" aria-atomic="true">
          <strong>{selected.label}</strong> — {selected.description}
          <span>Capturas com dados de demonstração. Selecione a imagem para ampliar.</span>
        </figcaption>
      </figure>
      <div className="capture-selector" role="group" aria-label="Telas do PastorApp">
        {screenshots.map((shot, index) => (
          <button key={shot.file} type="button" aria-pressed={index === selectedIndex}
            aria-controls="pastorapp-capture" onClick={() => setSelectedIndex(index)}>
            {shot.label}
          </button>
        ))}
      </div>
    </div>
  )
}
