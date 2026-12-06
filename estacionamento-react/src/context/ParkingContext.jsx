import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react';
import { APP_CONFIG } from '../config/appConfig';
import { ReservaModel } from '../models/ReservaModel';
import { StorageService } from '../services/StorageService';

const ParkingContext = createContext(null);

function reservasReducer(state, action) {
  switch (action.type) {
    case 'salvar':
      return action.lista;
    case 'remover':
      return action.lista;
    default:
      return state;
  }
}

export function ParkingProvider({ children }) {
  const [reservas, dispatch] = useReducer(
    reservasReducer,
    undefined,
    ReservaModel.carregar
  );

  useEffect(() => {
    StorageService.salvar(reservas.map((reserva) => reserva.toJSON()));
  }, [reservas]);

  const listar = useCallback(() => ReservaModel.listar(reservas), [reservas]);

  const salvar = useCallback(
    (dados) => {
      const { lista, reserva } = ReservaModel.salvar(reservas, dados);
      dispatch({ type: 'salvar', lista });
      return reserva;
    },
    [reservas]
  );

  const remover = useCallback(
    (id) => {
      const { lista, removida } = ReservaModel.remover(reservas, id);
      dispatch({ type: 'remover', lista });
      return removida;
    },
    [reservas]
  );

  const vagasOcupadas = useMemo(
    () => ReservaModel.vagasOcupadas(reservas),
    [reservas]
  );

  const vagasDisponiveis = useMemo(
    () => ReservaModel.vagasDisponiveis(reservas),
    [reservas]
  );

  const totalVagas = APP_CONFIG.totalVagas;
  const totalOcupadas = reservas.length;
  const totalDisponiveis = Math.max(totalVagas - totalOcupadas, 0);
  const percentualDisponivel = totalVagas
    ? Math.round((totalDisponiveis / totalVagas) * 100)
    : 0;

  const vagaOcupada = useCallback(
    (numero) => vagasOcupadas.includes(Number(numero)),
    [vagasOcupadas]
  );

  const value = useMemo(
    () => ({
      reservas,
      totalVagas,
      totalOcupadas,
      totalDisponiveis,
      percentualDisponivel,
      vagasOcupadas,
      vagasDisponiveis,
      vagaOcupada,
      listar,
      salvar,
      remover,
    }),
    [
      reservas,
      totalVagas,
      totalOcupadas,
      totalDisponiveis,
      percentualDisponivel,
      vagasOcupadas,
      vagasDisponiveis,
      vagaOcupada,
      listar,
      salvar,
      remover,
    ]
  );

  return (
    <ParkingContext.Provider value={value}>{children}</ParkingContext.Provider>
  );
}

export function useParking() {
  const contexto = useContext(ParkingContext);

  if (!contexto) {
    throw new Error('useParking deve ser usado dentro de ParkingProvider.');
  }

  return contexto;
}
