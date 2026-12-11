import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Aviso de privacidade da lista de espera",
  description: `Como a lista de espera da ${SITE.name} usa o seu e-mail.`,
};

/**
 * Região onde o banco do Supabase fica hospedado. A LGPD pede que a pessoa
 * saiba onde os dados estão, então o aviso só pode ser publicado com essa
 * informação preenchida. Enquanto ela faltar, a página mostra um aviso de
 * rascunho, como já acontece com o e-mail de contato.
 */
const REGIAO_DE_HOSPEDAGEM = process.env.NEXT_PUBLIC_SUPABASE_REGION?.trim();

export default function PrivacidadePage() {
  return (
    <article className="container prose">
      <h1>Aviso de privacidade da lista de espera</h1>

      {!SITE.contactEmail && (
        <p className="aviso-rascunho" role="alert">
          <strong>Rascunho:</strong> o canal de contato ainda não foi definido.
          Não publique esta página antes de preencher{" "}
          <code>SITE.contactEmail</code> em <code>lib/site.ts</code>.
        </p>
      )}

      <p>Última atualização: 11 de dezembro de 2026.</p>

      <h2>Quem cuida dos seus dados</h2>
      <p>
        A {SITE.name} é um projeto comunitário em construção.{" "}
        {SITE.contactEmail ? (
          <>
            Para qualquer assunto sobre seus dados, escreva para{" "}
            <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
          </>
        ) : (
          "O canal de contato será informado aqui antes da abertura da lista."
        )}
      </p>

      <h2>Quais dados coletamos</h2>
      <ul>
        <li>
          <strong>E-mail</strong> (obrigatório), para avisar você quando o fórum
          abrir.
        </li>
        <li>
          <strong>Nome e estado</strong> (opcionais), para saber de onde são as
          pessoas interessadas.
        </li>
        <li>
          <strong>Data e hora</strong> em que você concordou em entrar na lista.
        </li>
        <li>
          <strong>Endereço IP</strong>, usado apenas para limitar envios
          automáticos. Ele fica na memória do servidor por até um minuto e não é
          gravado no banco de dados.
        </li>
      </ul>

      <h2>Para que usamos</h2>
      <p>
        Para avisar por e-mail quando a plataforma abrir e para convidar você
        para entrevistas e testes. Não enviamos publicidade de terceiros e não
        vendemos dados.
      </p>

      <h2>Base legal</h2>
      <p>
        Seu consentimento, dado ao enviar o formulário (art. 7º, inciso I, da
        Lei Geral de Proteção de Dados). Você pode retirar o consentimento a
        qualquer momento, e a retirada não afeta o tratamento feito antes dela.
      </p>

      <h2>Por quanto tempo guardamos</h2>
      <p>
        Seu e-mail fica na lista até você pedir para sair ou até seis meses
        depois da abertura da plataforma, o que acontecer primeiro. Depois
        disso, os dados são apagados.
      </p>

      <h2>Com quem compartilhamos</h2>
      <p>
        Os dados ficam num banco de dados PostgreSQL gerenciado pelo Supabase, e
        a página é servida pela Vercel. Esses fornecedores processam os dados
        apenas para prestar o serviço.
      </p>
      {REGIAO_DE_HOSPEDAGEM ? (
        <p>Os dados ficam hospedados na região {REGIAO_DE_HOSPEDAGEM}.</p>
      ) : (
        <p className="aviso-rascunho" role="alert">
          <strong>Rascunho:</strong> a região de hospedagem ainda não foi
          definida. Não publique esta página antes de preencher{" "}
          <code>NEXT_PUBLIC_SUPABASE_REGION</code> (ver{" "}
          <code>.env.example</code>).
        </p>
      )}

      <h2>Seus direitos</h2>
      <p>Você pode pedir, a qualquer momento:</p>
      <ul>
        <li>confirmação de que tratamos seus dados e acesso a eles;</li>
        <li>correção de dados incompletos, inexatos ou desatualizados;</li>
        <li>anonimização, bloqueio ou eliminação dos dados;</li>
        <li>revogação do consentimento;</li>
        <li>
          reclamação à Autoridade Nacional de Proteção de Dados (ANPD), se
          entender que seus direitos não foram respeitados.
        </li>
      </ul>

      <h2>Menores de idade</h2>
      <p>A lista de espera é voltada a pessoas maiores de 18 anos.</p>

      <h2>Alterações</h2>
      <p>
        Se este aviso mudar, a data de atualização no topo será alterada.
        Mudanças que afetem a finalidade do tratamento serão avisadas por e-mail
        antes de valerem.
      </p>
    </article>
  );
}
