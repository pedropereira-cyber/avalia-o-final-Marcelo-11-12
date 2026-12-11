const formatadorMoeda = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

const formatadorNumero = new Intl.NumberFormat('pt-BR');

export function formatarMoeda(valor: number): string {
  return formatadorMoeda.format(valor);
}

export function formatarNumero(valor: number): string {
  return formatadorNumero.format(valor);
}

export function formatarData(dataIso: string): string {
  const [ano, mes, dia] = dataIso.split('T')[0].split('-');
  if (!ano || !mes || !dia) return dataIso;
  return `${dia}/${mes}/${ano}`;
}

export function dataAtualIso(): string {
  const hoje = new Date();
  const mes = String(hoje.getMonth() + 1).padStart(2, '0');
  const dia = String(hoje.getDate()).padStart(2, '0');
  return `${hoje.getFullYear()}-${mes}-${dia}`;
}
