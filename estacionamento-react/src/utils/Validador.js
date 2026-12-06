const PLACA_ANTIGA = /^[A-Z]{3}-?[0-9]{4}$/;
const PLACA_MERCOSUL = /^[A-Z]{3}[0-9][A-Z][0-9]{2}$/;

export const Validador = {
  validarPlaca(placa) {
    const normalizada = String(placa || '').toUpperCase().replace(/\s/g, '');
    return PLACA_ANTIGA.test(normalizada) || PLACA_MERCOSUL.test(normalizada);
  },

  normalizarTextoBusca(valor) {
    return String(valor || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  },

  normalizarPlaca(placa) {
    return String(placa || '')
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '');
  },
};
