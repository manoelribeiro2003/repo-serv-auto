/** Data e hora atual em Fortaleza, no formato YYYY-MM-DD HH:mm:ss */
export const nowDateTime = (): string =>
  new Date().toLocaleString('sv-SE', { timeZone: 'America/Fortaleza' });
