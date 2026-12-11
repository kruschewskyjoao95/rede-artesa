import { createClient, type PostgrestError } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { validateWaitlistInput } from "@/lib/waitlist";

const MAX_BODY_BYTES = 4_000;
const LIMITE_POR_MINUTO = 5;
const JANELA_MS = 60_000;

/** Melhor esforço: o mapa vive na memória de cada instância e some quando ela reinicia. */
const acessos = new Map<string, number[]>();

function excedeuLimite(chave: string): boolean {
  const agora = Date.now();
  const recentes = (acessos.get(chave) ?? []).filter(
    (t) => agora - t < JANELA_MS,
  );

  if (recentes.length >= LIMITE_POR_MINUTO) {
    acessos.set(chave, recentes);
    return true;
  }

  recentes.push(agora);
  if (acessos.size > 5_000) acessos.clear();
  acessos.set(chave, recentes);
  return false;
}

/**
 * Garante que a chave configurada é pública. A chave `service_role` ignora as regras
 * de segurança do banco e nunca pode ficar numa variável `NEXT_PUBLIC_`.
 */
function ehChavePublica(chave: string): boolean {
  if (chave.startsWith("sb_secret_")) return false;
  if (chave.startsWith("sb_publishable_")) return true;

  const partes = chave.split(".");
  if (partes.length !== 3) return false;

  try {
    const conteudo = JSON.parse(
      Buffer.from(partes[1], "base64url").toString("utf8"),
    );
    return conteudo.role === "anon";
  } catch {
    return false;
  }
}

/**
 * Endereço de quem fez o pedido, para contar os envios por pessoa.
 *
 * O primeiro valor de x-forwarded-for é o que a plataforma de hospedagem
 * (Vercel) acrescenta; um cliente pode mandar o header ele mesmo, então
 * ele sozinho não serve. Em produção o endereço real vem do
 * x-vercel-forwarded-for, que a Vercel sobrescreve.
 */
function ipDoPedido(request: Request): string {
  const doProxy =
    request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return doProxy || "desconhecido";
}

function respostaDeFalha(semConexao: boolean) {
  const dica =
    semConexao && process.env.NODE_ENV === "development"
      ? " Verifique se o Supabase local está rodando (npx supabase start)."
      : "";
  return NextResponse.json(
    {
      erro: `Não foi possível registrar agora. Tente de novo em instantes.${dica}`,
    },
    { status: 500 },
  );
}

const SUCESSO =
  "Pronto! Se este e-mail ainda não estava na lista, você receberá um aviso quando o fórum abrir.";

export async function POST(request: Request) {
  // O cabeçalho content-length é só uma dica: o cliente pode omitir ou
  // mentir. O corpo é lido com limite para que o tamanho real seja medido.
  const declarado = Number(request.headers.get("content-length") ?? 0);
  if (declarado > MAX_BODY_BYTES) {
    return NextResponse.json(
      { erro: "Requisição grande demais." },
      { status: 413 },
    );
  }

  let corpo: unknown;
  try {
    const texto = await request.text();
    if (Buffer.byteLength(texto, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { erro: "Requisição grande demais." },
        { status: 413 },
      );
    }
    corpo = JSON.parse(texto);
  } catch {
    return NextResponse.json(
      { erro: "Não foi possível ler o formulário." },
      { status: 400 },
    );
  }

  // Campo isca preenchido: provavelmente é robô. Respondemos como se tivesse dado certo.
  if (
    typeof corpo === "object" &&
    corpo !== null &&
    (corpo as Record<string, unknown>).site
  ) {
    return NextResponse.json({ mensagem: SUCESSO });
  }

  const validacao = validateWaitlistInput(corpo);
  if (!validacao.ok) {
    return NextResponse.json({ erro: validacao.error }, { status: 400 });
  }

  const ip = ipDoPedido(request);
  if (excedeuLimite(ip)) {
    return NextResponse.json(
      { erro: "Muitos envios seguidos. Aguarde um minuto e tente de novo." },
      { status: 429 },
    );
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    if (process.env.NODE_ENV === "development") {
      console.warn(
        "[lista de espera] Supabase não configurado; registro simulado:",
        validacao.data.email,
      );
      return NextResponse.json({ mensagem: SUCESSO, simulado: true });
    }
    return NextResponse.json(
      { erro: "A lista de espera ainda não está configurada." },
      { status: 503 },
    );
  }

  if (!ehChavePublica(anonKey)) {
    console.error(
      "[lista de espera] NEXT_PUBLIC_SUPABASE_ANON_KEY não é uma chave pública. Use a chave anon.",
    );
    return NextResponse.json(
      { erro: "A lista de espera está com configuração inválida." },
      { status: 503 },
    );
  }

  const supabase = createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  let error: PostgrestError | null;
  try {
    ({ error } = await supabase.from("waitlist").insert({
      email: validacao.data.email,
      nome: validacao.data.nome,
      uf: validacao.data.uf,
      consentimento: true,
      consentido_em: new Date().toISOString(),
    }));
  } catch (falha) {
    console.error("[lista de espera] falha de conexão:", falha);
    return respostaDeFalha(true);
  }

  // 23505 = e-mail já cadastrado. A resposta é a mesma para não revelar quem está na lista.
  if (error && error.code !== "23505") {
    // Erros do Postgres sempre têm código; a biblioteca devolve código vazio quando a rede falha.
    console.error(
      "[lista de espera] falha ao gravar:",
      error.code || error.message,
    );
    return respostaDeFalha(error.code === "");
  }

  return NextResponse.json({ mensagem: SUCESSO });
}
