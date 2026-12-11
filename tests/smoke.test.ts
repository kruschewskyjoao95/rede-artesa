/**
 * Teste de fumaça: garante que o runner funciona e que a validação
 * da lista de espera responde. Os testes de verdade da Fase 2
 * (autenticação e RLS) entram depois.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { validateWaitlistInput, UFS } from "../lib/waitlist.ts";

test("a lista de estados tem as 27 unidades federativas", () => {
  assert.equal(UFS.length, 27);
});

test("aceita um e-mail válido com consentimento", () => {
  const resultado = validateWaitlistInput({
    email: "  Ana@example.com ",
    consentimento: true,
  });

  assert.equal(resultado.ok, true);
  if (resultado.ok) {
    assert.equal(resultado.data.email, "ana@example.com");
    assert.equal(resultado.data.nome, null);
    assert.equal(resultado.data.uf, null);
  }
});

test("recusa e-mail inválido", () => {
  const resultado = validateWaitlistInput({
    email: "nao-e-email",
    consentimento: true,
  });

  assert.equal(resultado.ok, false);
});

test("recusa sem consentimento", () => {
  const resultado = validateWaitlistInput({
    email: "ana@example.com",
    consentimento: false,
  });

  assert.equal(resultado.ok, false);
});
