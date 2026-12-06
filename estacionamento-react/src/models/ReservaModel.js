import { APP_CONFIG } from '../config/appConfig';
import { seedReservas } from '../data/seed';
import { StorageService } from '../services/StorageService';
import { Validador } from '../utils/Validador';
import { Reserva } from './Reserva';

const CAMPOS_OBRIGATORIOS = [
  ['placa', 'placa do veículo'],
  ['proprietario', 'nome do proprietário'],
  ['apartamento', 'número do apartamento'],
  ['bloco', 'bloco do apartamento'],
  ['modelo', 'modelo do veículo'],
  ['cor', 'cor do veículo'],
  ['vaga', 'número da vaga'],
];

export const ReservaModel = {
  carregar() {
    const dados = StorageService.carregar();

    if (Array.isArray(dados)) {
      return dados.map((item) => Reserva.fromJSON(item));
    }

    const reservasIniciais = seedReservas.map((item, indice) =>
      Reserva.fromJSON({ ...item, id: `seed-${indice + 1}` })
    );

    StorageService.salvar(reservasIniciais.map((reserva) => reserva.toJSON()));
    return reservasIniciais;
  },

  listar(reservas) {
    return [...reservas];
  },

  salvar(reservas, dados) {
    CAMPOS_OBRIGATORIOS.forEach(([campo, descricao]) => {
      if (!String(dados[campo] ?? '').trim()) {
        throw new Error(`Informe ${descricao}.`);
      }
    });

    const reserva = new Reserva(dados);

    if (!Validador.validarPlaca(reserva.placa)) {
      throw new Error(
        'Placa inválida. Use o formato Mercosul (ABC1D23) ou o formato antigo (ABC-1234).'
      );
    }

    const placaJaCadastrada = reservas.some(
      (item) =>
        Validador.normalizarPlaca(item.placa) ===
        Validador.normalizarPlaca(reserva.placa)
    );

    if (placaJaCadastrada) {
      throw new Error(
        `Já existe uma reserva cadastrada para a placa ${reserva.placa}.`
      );
    }

    const vagaOcupada = reservas.some(
      (item) => Number(item.vaga) === reserva.vaga
    );

    if (vagaOcupada) {
      throw new Error(
        `A vaga ${String(reserva.vaga).padStart(2, '0')} já está ocupada. Escolha outra vaga disponível.`
      );
    }

    if (
      !Number.isInteger(reserva.vaga) ||
      reserva.vaga < 1 ||
      reserva.vaga > APP_CONFIG.totalVagas
    ) {
      throw new Error('Selecione uma vaga válida.');
    }

    return {
      lista: [...reservas, reserva],
      reserva,
    };
  },

  remover(reservas, id) {
    const indice = reservas.findIndex((reserva) => reserva.id === id);

    if (indice === -1) {
      throw new Error('Reserva não encontrada. Atualize a página e tente novamente.');
    }

    const removida = reservas[indice];

    return {
      lista: reservas.filter((reserva) => reserva.id !== id),
      removida,
    };
  },

  vagasOcupadas(reservas) {
    return reservas
      .map((reserva) => Number(reserva.vaga))
      .sort((a, b) => a - b);
  },

  vagasDisponiveis(reservas) {
    const ocupadas = new Set(this.vagasOcupadas(reservas));
    const disponiveis = [];

    for (let numero = 1; numero <= APP_CONFIG.totalVagas; numero += 1) {
      if (!ocupadas.has(numero)) {
        disponiveis.push(numero);
      }
    }

    return disponiveis;
  },
};
