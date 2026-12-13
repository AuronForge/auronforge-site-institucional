export default function PastorAppShowcase() {
  return (
    <figure className="project-cover">
      <div className="project-art pastor-composition">
        <div className="pastor-desktop">
          <img src="/captures/pastorapp/03-lista-participantes.png"
            width="2880" height="1800" loading="lazy" decoding="async"
            alt="Lista de participantes do PastorApp no computador, com dados de demonstração."/>
        </div>
        <div className="pastor-phone">
          <img src="/captures/pastorapp/02c-autocadastro-celular.png"
            width="1170" height="1992" loading="lazy" decoding="async"
            alt="Autocadastro do PastorApp no celular, com campos vazios."/>
        </div>
      </div>
      <figcaption>Desktop e celular · Dados de demonstração.</figcaption>
    </figure>
  )
}
