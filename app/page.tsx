import WaitlistForm from "@/components/WaitlistForm";
import { SITE } from "@/lib/site";

const DORES = [
  {
    titulo: "Isolamento profissional",
    texto:
      "Trabalhar em casa, muitas vezes sozinha, sem com quem trocar ideias sobre o ofício.",
  },
  {
    titulo: "Precificação",
    texto:
      "Dúvida sobre quanto cobrar, como contar o custo do material e o tempo de trabalho.",
  },
  {
    titulo: "Inclusão digital",
    texto:
      "Pouca familiaridade com ferramentas online e receio de expor o trabalho.",
  },
  {
    titulo: "Acesso a mercados",
    texto:
      "Dificuldade para encontrar clientes e apoio além do círculo mais próximo.",
  },
];

const MVP = [
  {
    titulo: "Fórum de discussão",
    texto:
      "Tópicos e comentários organizados por temas como materiais, precificação e mostra de trabalhos.",
  },
  {
    titulo: "Perfil de artesã",
    texto: "Foto, bio, especialidades e links para suas redes ou sua loja.",
  },
  {
    titulo: "Busca",
    texto: "Para encontrar respostas que já foram dadas antes.",
  },
  {
    titulo: "Moderação e denúncias",
    texto:
      "Regras claras e um jeito simples de avisar quando algo não está certo.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>
            Um lugar onde artesãs se ajudam, aprendem juntas e não precisam
            resolver tudo sozinhas.
          </h1>
          <p className="lead">
            A {SITE.name} é uma comunidade online para artesãs brasileiras: um
            fórum calmo e moderado para tirar dúvidas, mostrar o trabalho e
            encontrar apoio.
          </p>
          <p className="acoes">
            <a className="button" href="#lista">
              Entrar na lista de espera
            </a>
            <a className="button button-secundario" href="#sobre">
              Entender o projeto
            </a>
          </p>
        </div>
      </section>

      <section id="sobre" className="section section-alt">
        <div className="container">
          <h2>Por que isso existe</h2>
          <p>
            Muitas artesãs brasileiras enfrentam dificuldades parecidas: pouca
            inclusão digital, dúvida na hora de precificar, isolamento
            profissional e pouco acesso a mercados e redes de apoio. As redes
            sociais generalistas são barulhentas e não foram feitas para esse
            público.
          </p>
          <p>
            Estes pontos são hipóteses que a primeira fase do projeto vai
            verificar em entrevistas com artesãs de diferentes regiões e
            especialidades.
          </p>
          <ul className="cards">
            {DORES.map((dor) => (
              <li className="card" key={dor.titulo}>
                <h3>{dor.titulo}</h3>
                <p>{dor.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>O que estamos construindo</h2>
          <p>A primeira versão terá:</p>
          <ul className="cards">
            {MVP.map((item) => (
              <li className="card" key={item.titulo}>
                <h3>{item.titulo}</h3>
                <p>{item.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2>Em que ponto estamos</h2>
          <p>
            Esta é a primeira fase do projeto: pesquisa e validação. O fórum
            ainda não existe. Antes de escrever o código, queremos ouvir
            artesãs para entender o que mais importa.
          </p>
          <h3>Como participar</h3>
          <ol className="passos">
            <li>
              Entre na lista de espera para saber quando o fórum abrir.
            </li>
            <li>
              Converse com a gente em uma entrevista de cerca de 30 minutos,
              por vídeo, áudio ou mensagem.
            </li>
            <li>
              Contribua com código, design, pesquisa ou revisão de textos.
            </li>
          </ol>
        </div>
      </section>

      <section id="lista" className="section">
        <div className="container">
          <h2>Lista de espera</h2>
          <p className="waitlist">
            Vamos avisar por e-mail quando o fórum abrir. Não enviamos
            publicidade e você pode sair da lista quando quiser.
          </p>
          <div className="waitlist">
            <WaitlistForm />
          </div>
        </div>
      </section>
    </>
  );
}
