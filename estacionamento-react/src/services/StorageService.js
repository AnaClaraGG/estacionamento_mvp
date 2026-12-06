import { APP_CONFIG } from '../config/appConfig';

export const StorageService = {
  carregar() {
    try {
      const conteudo = window.localStorage.getItem(APP_CONFIG.storageKey);
      return conteudo ? JSON.parse(conteudo) : null;
    } catch (erro) {
      console.warn('Não foi possível ler as reservas salvas.', erro);
      return null;
    }
  },

  salvar(dados) {
    try {
      window.localStorage.setItem(APP_CONFIG.storageKey, JSON.stringify(dados));
    } catch (erro) {
      console.warn('Não foi possível salvar as reservas neste navegador.', erro);
    }
  },
};
