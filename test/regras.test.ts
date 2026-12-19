import { test } from 'node:test';
import assert from 'node:assert/strict';
import { recomendarPlano, validarContato, precoAnual, economiaAnual, totalAnual, reais, montarMensagem } from '../src/scripts/regras.ts';

test('recomenda o plano conforme o tipo de empresa e os funcionários', () => {
  assert.equal(recomendarPlano('mei', 0).plano, 'MEI');
  assert.equal(recomendarPlano('mei', 1).plano, 'Simples');
  assert.equal(recomendarPlano('servicos', 0).plano, 'Simples');
  assert.equal(recomendarPlano('servicos', 4).plano, 'Completo');
  assert.equal(recomendarPlano('comercio', 0).plano, 'Completo');
});

test('aceita celular com ou sem máscara e com 55', () => {
  for (const numero of ['(31) 98888-7777', '31988887777', '+55 31 98888-7777']) {
    assert.deepEqual(validarContato('Joana Lima', numero), {});
  }
});

test('recusa nome curto, telefone fixo e número sem DDD', () => {
  assert.ok(validarContato('Jo', '31988887777').nome);
  assert.ok(validarContato('Joana', '(31) 3333-4444').whatsapp);
  assert.ok(validarContato('Joana', '98888-7777').whatsapp);
});

test('calcula o preço anual com 15% de desconto, arredondado', () => {
  assert.equal(precoAnual(89), 76);
  assert.equal(precoAnual(249), 212);
  assert.equal(precoAnual(449), 382);
});

test('calcula a economia por ano a partir da diferença mensal', () => {
  assert.equal(economiaAnual(249), 444);
  assert.equal(economiaAnual(89), 156);
  assert.equal(economiaAnual(449), 804);
  assert.equal(totalAnual(249), 2544);
});

test('formata valores em reais sem centavos', () => {
  assert.equal(reais(1284).replace(/\s/g, ' '), 'R$ 1.284');
  assert.equal(reais(212).replace(/\s/g, ' '), 'R$ 212');
});

test('monta a mensagem do WhatsApp, com ou sem observação', () => {
  const base = { nome: '  Joana Lima ', empresa: 'Sou MEI', plano: 'MEI', mensagem: '   ' };
  assert.equal(
    montarMensagem(base),
    'Olá! Meu nome é Joana Lima e quero uma proposta de contabilidade.\nEmpresa: Sou MEI\nPlano de interesse: MEI',
  );
  assert.match(montarMensagem({ ...base, mensagem: ' Tenho 2 funcionários ' }), /\nMensagem: Tenho 2 funcionários$/);
});

test('sem nome, a mensagem mostra um lembrete no lugar', () => {
  const texto = montarMensagem({ nome: '', empresa: 'Sou MEI', plano: 'Ainda não sei', mensagem: '' });
  assert.match(texto, /^Olá! Meu nome é \(seu nome\) e quero/);
});

test('mantém o texto digitado como está, sem interpretar HTML', () => {
  const texto = montarMensagem({ nome: '<b>Ana</b>', empresa: 'Sou MEI', plano: 'MEI', mensagem: '' });
  assert.ok(texto.includes('<b>Ana</b>'));
});
