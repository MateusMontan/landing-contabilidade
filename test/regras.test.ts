import { test } from 'node:test';
import assert from 'node:assert/strict';
import { recomendarPlano, validarContato } from '../src/scripts/regras.ts';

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
