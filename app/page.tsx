import WaitlistForm from "@/components/WaitlistForm";
import ListaPerguntas from "@/components/ListaPerguntas";

export default function HomePage() {
  return (
    <div className="container entrada">
      <h1>Um lugar onde artesãs tiram dúvida umas das outras.</h1>
      <p className="entrada__frase">
        Sem algoritmo no meio e sem ninguém competindo para aparecer mais.
      </p>

      <ListaPerguntas />

      <section className="rodape-secao" id="criar">
        <h2>O fórum ainda não abriu</h2>
        <p>
          Estamos montando o espaço. Deixe seu e-mail e avisamos no dia em que
          for possível publicar a sua primeira pergunta.
        </p>
        <WaitlistForm />
      </section>
    </div>
  );
}
