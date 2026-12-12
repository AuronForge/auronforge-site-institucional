const scenes = [
  {
    file: '04-detalhe-participante.png',
    title: 'Cada informação no seu lugar.',
    text: 'Dados do participante organizados para a coordenação.',
    alt: 'Detalhe de um participante do PastorApp, com dados de demonstração.',
    className: 'pastor-detail',
  },
  {
    file: '03b-lista-filtros.png',
    title: 'Encontrar também é cuidar.',
    text: 'Busca e filtros para acompanhar os cadastros da pastoral.',
    alt: 'Filtros de situação, idade e período abertos na lista de participantes de demonstração.',
    className: 'pastor-filters',
  },
]

export default function PastorAppShowcase() {
  return (
    <div className="pastor-showcase">
      <figure className="pastor-cover">
        <div className="pastor-composition">
          <div className="pastor-desktop">
            <img src="/captures/pastorapp/03-lista-participantes.png"
              width="2880" height="1800" loading="lazy" decoding="async"
              alt="Lista de participantes do PastorApp no computador, com registros de demonstração."/>
          </div>
          <div className="pastor-phone">
            <img src="/captures/pastorapp/02c-autocadastro-celular.png"
              width="1170" height="1992" loading="lazy" decoding="async"
              alt="Autocadastro do PastorApp adaptado ao celular, com campos vazios."/>
          </div>
          <span className="pastor-cover-label" aria-hidden="true">Pessoas conectadas.<br/>Informações organizadas.</span>
        </div>
        <figcaption>PastorApp em uso no computador e no celular. Capturas com dados de demonstração.</figcaption>
      </figure>
      <div className="pastor-scenes">
        {scenes.map(scene => (
          <figure className={scene.className} key={scene.file}>
            <div className="pastor-scene-image">
              <img src={`/captures/pastorapp/${scene.file}`} width="2880" height="1800"
                loading="lazy" decoding="async" alt={scene.alt}/>
            </div>
            <figcaption><strong>{scene.title}</strong><span>{scene.text}</span></figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}
