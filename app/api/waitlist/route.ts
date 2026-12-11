import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { validateWaitlistInput } from "@/lib/waitlist";

const MAX_BODY_BYTES = 4_000;
const LIMITE_POR_MINUTO = 5;
const JANELA_MS = 60_000;

/** Melhor esforço: o mapa vive na memória de cada instância e some quando ela reinicia. */
const acessos = new Map<string, number[]>();

function excedeuLimite(chave: string): boolean {
  const agora = Date.now();
  const recentes = (acessos.get(chave) ?? []).filter((t) => agora - t < JANELA_MS);

  if (recentes.length >= LIMITE_POR_MINUTO) {
    acessos.set(chave, recentes);
    return true;
  }

  recentes.push(agora);
  if (acessos.size > 5_000) acessos.clear();
  acessos.set(chave, recentes);
  return false;
}

const SUCESSO =
  "Pronto! Se este e-mail ainda não estava na lista, você receberá um aviso quando o fórum abrir.";

export async function POST(request: Request) {
  const tamanho = Number(request.headers.get("content-length") ?? 0);
  if (tamanho > MAX_BODY_BYTES) {
    return NextResponse.json({ erro: "Requisição grande demais." }, { status: 413 });
  }

  let corpo: unknown;
  try {
    corpo = await request.json();
  } catch {
    return NextResponse.json({ erro: "Não foi possível ler o formulário." }, { status: 400 });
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

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "desconhecido";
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

  const supabase = createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { error } = await supabase.from("waitlist").insert({
    email: validacao.data.email,
    nome: validacao.data.nome,
    uf: validacao.data.uf,
    consentimento: true,
    consentido_em: new Date().toISOString(),
  });

  // 23505 = e-mail já cadastrado. A resposta é a mesma para não revelar quem está na lista.
  if (error && error.code !== "23505") {
    console.error("[lista de espera] falha ao gravar:", error.code);
    return NextResponse.json(
      { erro: "Não foi possível registrar agora. Tente de novo em instantes." },
      { status: 500 },
    );
  }

  return NextResponse.json({ mensagem: SUCESSO });
}
