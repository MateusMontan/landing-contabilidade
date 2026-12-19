import { DESCONTO_ANUAL_PERCENTUAL, montarMensagem, recomendarPlano, validarContato } from './regras';

// Comportamento da página: alternância mensal/anual, recomendação de plano, prévia do WhatsApp e formulário de contato.
// Todo texto vindo de campos é inserido com textContent, nunca com innerHTML.

const semAnimacao = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rolarPara = (elemento: Element) => elemento.scrollIntoView({ behavior: semAnimacao ? 'auto' : 'smooth', block: 'nearest' });

// ---- Mensal / anual ----
const botoesPeriodo = document.querySelectorAll<HTMLButtonElement>('.periodo');
botoesPeriodo.forEach((botao) =>
  botao.addEventListener('click', () => {
    const periodo = botao.dataset.periodo as 'mensal' | 'anual';
    botoesPeriodo.forEach((b) => b.setAttribute('aria-pressed', String(b === botao)));
    document.querySelectorAll<HTMLElement>('.plano').forEach((plano) => plano.classList.toggle('anual', periodo === 'anual'));
    document.querySelectorAll<HTMLElement>('.preco').forEach((preco) => (preco.textContent = preco.dataset[periodo] ?? ''));
    document.querySelector('#aviso-periodo')!.textContent =
      periodo === 'anual'
        ? `Preços do plano anual, com ${DESCONTO_ANUAL_PERCENTUAL}% de desconto, e a economia por ano de cada plano.`
        : 'Preços do plano mensal.';
  }),
);

// ---- Formulário de contato e prévia do WhatsApp ----
const formulario = document.querySelector<HTMLFormElement>('#form-contato')!;
const previa = document.querySelector<HTMLElement>('#previa')!;
const previaTexto = document.querySelector<HTMLElement>('#previa-texto')!;
const status = document.querySelector<HTMLElement>('#status-envio')!;

const campo = (nome: string) => formulario.elements.namedItem(nome) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function mensagemAtual(): string {
  return montarMensagem({ nome: campo('nome').value, empresa: campo('empresa').value, plano: campo('plano').value, mensagem: campo('mensagem').value });
}

function atualizarPrevia() {
  previaTexto.textContent = mensagemAtual();
  previa.classList.remove('previa-enviada');
  status.textContent = '';
}

formulario.addEventListener('input', atualizarPrevia);
formulario.addEventListener('change', atualizarPrevia);
atualizarPrevia();

// ---- Botões "Quero o plano X" preenchem o formulário ----
function escolherPlano(nome: string) {
  (campo('plano') as HTMLSelectElement).value = nome;
  atualizarPrevia();
}
document.querySelectorAll<HTMLAnchorElement>('[data-escolher]').forEach((link) =>
  link.addEventListener('click', () => escolherPlano(link.dataset.escolher ?? '')),
);

// ---- Recomendação de plano ----
const recomendador = document.querySelector<HTMLFormElement>('#recomendador')!;
recomendador.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const dados = new FormData(recomendador);
  const { plano, motivo } = recomendarPlano(String(dados.get('tipo')), Number(dados.get('funcionarios')));

  const saida = document.querySelector<HTMLElement>('#recomendacao')!;
  saida.replaceChildren();
  const caixa = document.createElement('div');
  caixa.className = 'flex flex-wrap items-center justify-between gap-4 rounded-xl border-l-8 border-destaque bg-marca-900 px-5 py-4 text-white';
  const texto = document.createElement('p');
  texto.className = 'min-w-0 flex-1 basis-64';
  const rotulo = document.createElement('span');
  rotulo.className = 'block text-xs font-semibold uppercase tracking-wider text-destaque';
  rotulo.textContent = 'Plano indicado para você';
  const nome = document.createElement('span');
  nome.className = 'block font-display text-3xl font-bold';
  nome.textContent = plano;
  const porque = document.createElement('span');
  porque.className = 'block text-marca-100';
  porque.textContent = `Porque ${motivo}.`;
  texto.append(rotulo, nome, porque);
  const botao = document.createElement('a');
  botao.href = '#contato';
  botao.dataset.escolher = plano;
  botao.className = 'escuro inline-flex min-h-12 items-center rounded-lg bg-destaque px-5 font-semibold text-marca-900 hover:brightness-95';
  botao.textContent = `Quero o plano ${plano}`;
  botao.addEventListener('click', () => escolherPlano(plano));
  caixa.append(texto, botao);
  saida.append(caixa);

  document.querySelectorAll<HTMLElement>('.plano').forEach((card) => {
    card.classList.toggle('indicado', card.querySelector('h3')?.textContent === plano);
  });
  rolarPara(caixa);
});

// ---- Envio do formulário ----
formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const nome = campo('nome').value;
  const whatsapp = campo('whatsapp').value;
  const erros = validarContato(nome, whatsapp);

  formulario.querySelectorAll<HTMLElement>('.erro').forEach((span) => {
    const nomeCampo = span.dataset.para!;
    span.textContent = erros[nomeCampo] ?? '';
    campo(nomeCampo).setAttribute('aria-invalid', String(Boolean(erros[nomeCampo])));
  });
  const primeiroErro = Object.keys(erros)[0];
  if (primeiroErro) {
    status.textContent = '';
    campo(primeiroErro).focus();
    return;
  }

  // No site real: window.open(`https://wa.me/55XXXXXXXXXXX?text=${encodeURIComponent(mensagemAtual())}`)
  previaTexto.textContent = mensagemAtual();
  previa.classList.add('previa-enviada');
  status.textContent = 'Mensagem pronta. Na demonstração, nada foi enviado: no site real, o WhatsApp abriria com o texto da prévia.';
  rolarPara(previa);
});
