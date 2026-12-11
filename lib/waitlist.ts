/**
 * Validação do formulário da lista de espera.
 * É usada pela rota de API; a página confia na validação nativa do navegador.
 */

export const UFS = [
  "AC",
  "AL",
  "AP",
  "AM",
  "BA",
  "CE",
  "DF",
  "ES",
  "GO",
  "MA",
  "MT",
  "MS",
  "MG",
  "PA",
  "PB",
  "PR",
  "PE",
  "PI",
  "RJ",
  "RN",
  "RS",
  "RO",
  "RR",
  "SC",
  "SP",
  "SE",
  "TO",
] as const;

export type UF = (typeof UFS)[number];

export type WaitlistData = {
  nome: string | null;
  email: string;
  uf: UF | null;
};

export type ValidationResult =
  { ok: true; data: WaitlistData } | { ok: false; error: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_EMAIL = 254;
const MAX_NOME = 80;

export function validateWaitlistInput(input: unknown): ValidationResult {
  if (typeof input !== "object" || input === null) {
    return { ok: false, error: "Dados inválidos." };
  }

  const { nome, email, uf, consentimento } = input as Record<string, unknown>;

  const emailLimpo =
    typeof email === "string" ? email.trim().toLowerCase() : "";
  if (!emailLimpo) {
    return { ok: false, error: "Informe seu e-mail." };
  }
  if (emailLimpo.length > MAX_EMAIL || !EMAIL.test(emailLimpo)) {
    return { ok: false, error: "Informe um e-mail válido." };
  }

  if (consentimento !== true) {
    return {
      ok: false,
      error: "É preciso concordar em receber os avisos para entrar na lista.",
    };
  }

  let nomeLimpo: string | null = null;
  if (typeof nome === "string" && nome.trim()) {
    nomeLimpo = nome.trim().replace(/\s+/g, " ");
    if (nomeLimpo.length > MAX_NOME) {
      return { ok: false, error: "O nome pode ter no máximo 80 caracteres." };
    }
  }

  let ufLimpa: UF | null = null;
  if (typeof uf === "string" && uf.trim()) {
    const candidata = uf.trim().toUpperCase();
    if (!(UFS as readonly string[]).includes(candidata)) {
      return { ok: false, error: "Selecione um estado válido." };
    }
    ufLimpa = candidata as UF;
  }

  return {
    ok: true,
    data: { nome: nomeLimpo, email: emailLimpo, uf: ufLimpa },
  };
}
