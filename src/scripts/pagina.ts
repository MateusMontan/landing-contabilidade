import { recomendarPlano, validarContato } from './regras';

// Comportamento da página: alternância mensal/anual, recomendação de plano e formulário de contato.

// ---- Mensal / anual ----
const botoesPeriodo = document.querySelectorAll<HTMLButtonElement>('.periodo');
botoesPeriodo.forEach((botao) =>
  botao.addEventListener('click', () => {
    const periodo = botao.dataset.periodo as 'mensal' | 'anual';
    botoesPeriodo.forEach((b) => b.setAttribute('aria-pressed', String(b === botao)));
    document.querySelectorAll<HTMLElement>('.plano').forEach((plano) => plano.classList.toggle('anual', periodo === 'anual'));
    document.querySelectorAll<HTMLElement>('.preco').forEach((preco) => (preco.textContent = preco.dataset[periodo] ?? ''));
  }),
);

// ---- Recomendação de plano ----
const recomendador = document.querySelector<HTMLFormElement>('#recomendador');
recomendador?.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const dados = new FormData(recomendador);
  const { plano, motivo } = recomendarPlano(String(dados.get('tipo')), Number(dados.get('funcionarios')));
  const saida = document.querySelector('#recomendacao')!;
  saida.innerHTML = '';
  const forte = document.createElement('strong');
  forte.textContent = `Plano ${plano}`;
  saida.append('Indicamos o ', forte, `: ${motivo}.`);
  document.querySelectorAll<HTMLElement>('.plano').forEach((card) => {
    const escolhido = card.querySelector('h3')?.textContent === plano;
    card.classList.toggle('ring-4', escolhido);
    card.classList.toggle('ring-destaque', escolhido);
  });
});

// ---- Botões "Quero o plano X" preenchem o formulário ----
const formulario = document.querySelector<HTMLFormElement>('#form-contato');
document.querySelectorAll<HTMLAnchorElement>('[data-escolher]').forEach((link) =>
  link.addEventListener('click', () => {
    const select = formulario?.elements.namedItem('plano') as HTMLSelectElement | null;
    if (select) select.value = link.dataset.escolher ?? '';
  }),
);

// ---- Formulário de contato ----
formulario?.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const dados = new FormData(formulario);
  const nome = String(dados.get('nome') ?? '');
  const whatsapp = String(dados.get('whatsapp') ?? '');
  const erros = validarContato(nome, whatsapp);

  formulario.querySelectorAll<HTMLElement>('.erro').forEach((span) => {
    const campo = span.dataset.para!;
    span.textContent = erros[campo] ?? '';
    formulario.querySelector(`[name="${campo}"]`)?.setAttribute('aria-invalid', String(Boolean(erros[campo])));
  });
  const primeiroErro = Object.keys(erros)[0];
  if (primeiroErro) {
    (formulario.querySelector(`[name="${primeiroErro}"]`) as HTMLElement).focus();
    return;
  }

  const mensagem = String(dados.get('mensagem') ?? '').trim();
  const texto = [
    `Olá! Meu nome é ${nome.trim()} e quero uma proposta de contabilidade.`,
    `Empresa: ${dados.get('empresa')}`,
    `Plano de interesse: ${dados.get('plano')}`,
    mensagem && `Mensagem: ${mensagem}`,
  ].filter(Boolean).join('\n');

  // No site real: window.open(`https://wa.me/55XXXXXXXXXXX?text=${encodeURIComponent(texto)}`)
  const previa = document.querySelector<HTMLElement>('#previa')!;
  document.querySelector('#previa-texto')!.textContent = texto;
  previa.hidden = false;
  previa.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
