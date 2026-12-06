export const Formatadores = {
  normalizarPlaca(valor) {
    return String(valor || '')
      .toUpperCase()
      .replace(/[^A-Z0-9-]/g, '')
      .slice(0, 8);
  },

  vaga(numero) {
    return String(numero).padStart(2, '0');
  },

  texto(valor) {
    return String(valor || '').trim();
  },
};
