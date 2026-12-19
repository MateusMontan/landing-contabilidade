// Regras sem dependência do navegador (testadas em test/regras.test.ts).

export function recomendarPlano(tipo: string, funcionarios: number): { plano: string; motivo: string } {
  if (tipo === 'comercio' || funcionarios >= 4) {
    return { plano: 'Completo', motivo: tipo === 'comercio' ? 'comércio precisa de controle fiscal de estoque' : 'a folha passa de 3 funcionários' };
  }
  if (tipo === 'mei' && funcionarios === 0) return { plano: 'MEI', motivo: 'cobre tudo o que o MEI precisa entregar' };
  if (tipo === 'mei') return { plano: 'Simples', motivo: 'o plano MEI não cobre funcionários, e o Simples já inclui a folha de pagamento' };
  return { plano: 'Simples', motivo: 'inclui a apuração do Simples Nacional e até 3 funcionários' };
}

export function apenasDigitos(texto: string): string {
  return texto.replace(/\D/g, '');
}

export function validarContato(nome: string, whatsapp: string): Record<string, string> {
  const erros: Record<string, string> = {};
  if (nome.trim().length < 3) erros.nome = 'Informe seu nome.';
  const digitos = apenasDigitos(whatsapp).replace(/^55(?=\d{10,11}$)/, '');
  if (!/^[1-9]{2}9\d{8}$/.test(digitos)) erros.whatsapp = 'Informe um celular com DDD, por exemplo (31) 99999-9999.';
  return erros;
}

// ---- Preços ----
export const DESCONTO_ANUAL_PERCENTUAL = 15;

/** Mensalidade no plano anual, arredondada para o real mais próximo. */
export function precoAnual(mensal: number): number {
  return Math.round((mensal * (100 - DESCONTO_ANUAL_PERCENTUAL)) / 100);
}

/** Quanto se economiza por ano pagando o plano anual (diferença mensal × 12). */
export function economiaAnual(mensal: number): number {
  return (mensal - precoAnual(mensal)) * 12;
}

/** Total cobrado por ano no plano anual. */
export function totalAnual(mensal: number): number {
  return precoAnual(mensal) * 12;
}

export function reais(valor: number): string {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
}

// ---- Mensagem do WhatsApp ----
export interface DadosContato {
  nome: string;
  empresa: string;
  plano: string;
  mensagem: string;
}

/** Monta o texto da mensagem. Sem nome, mostra um lembrete no lugar. */
export function montarMensagem({ nome, empresa, plano, mensagem }: DadosContato): string {
  const observacao = mensagem.trim();
  return [
    `Olá! Meu nome é ${nome.trim() || '(seu nome)'} e quero uma proposta de contabilidade.`,
    `Empresa: ${empresa}`,
    `Plano de interesse: ${plano}`,
    observacao && `Mensagem: ${observacao}`,
  ].filter(Boolean).join('\n');
}
