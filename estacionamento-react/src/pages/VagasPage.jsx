import { useCallback, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from '../components/Modal';
import Toast from '../components/Toast';
import { CarIcon, PlusIcon, SearchIcon, TrashIcon } from '../components/Icons';
import { useParking } from '../context/ParkingContext';
import { Formatadores } from '../utils/Formatadores';
import { Validador } from '../utils/Validador';

export default function VagasPage() {
  const { listar, remover, totalVagas, totalOcupadas, totalDisponiveis } =
    useParking();
  const [busca, setBusca] = useState('');
  const [reservaParaRemover, setReservaParaRemover] = useState(null);
  const [toast, setToast] = useState('');

  const reservas = listar();

  const reservasFiltradas = useMemo(() => {
    const termo = Validador.normalizarTextoBusca(busca).trim();

    if (!termo) {
      return reservas;
    }

    return reservas.filter((reserva) =>
      [
        reserva.placa,
        reserva.proprietario,
        reserva.apartamento,
        reserva.bloco,
        reserva.modelo,
        reserva.cor,
        Formatadores.vaga(reserva.vaga),
      ].some((valor) => Validador.normalizarTextoBusca(valor).includes(termo))
    );
  }, [busca, reservas]);

  const fecharToast = useCallback(() => setToast(''), []);

  function confirmarRemocao() {
    try {
      const removida = remover(reservaParaRemover.id);
      setToast(
        `Reserva da vaga ${Formatadores.vaga(removida.vaga)} removida com sucesso.`
      );
    } catch (excecao) {
      setToast(excecao.message);
    } finally {
      setReservaParaRemover(null);
    }
  }

  const quantidade = reservasFiltradas.length;
  const contador =
    quantidade === 0
      ? 'Nenhuma reserva encontrada'
      : `${quantidade} ${quantidade === 1 ? 'reserva encontrada' : 'reservas encontradas'}`;

  return (
    <main className="container page">
      <div className="page__header">
        <div className="page__heading">
          <span className="eyebrow">Consulta</span>
          <h1>Vagas cadastradas</h1>
          <p>
            Consulte as reservas do condomínio e remova cadastros quando
            necessário.
          </p>
        </div>
        <Link className="btn btn--primary" to="/">
          <PlusIcon />
          Nova reserva
        </Link>
      </div>

      <section className="stats-row" aria-label="Resumo das vagas">
        <article className="card stat-mini">
          <span className="stat-mini__label">Total de vagas</span>
          <strong className="stat-mini__value">{totalVagas}</strong>
        </article>
        <article className="card stat-mini stat-mini--warning">
          <span className="stat-mini__label">Vagas ocupadas</span>
          <strong className="stat-mini__value">{totalOcupadas}</strong>
        </article>
        <article className="card stat-mini stat-mini--success">
          <span className="stat-mini__label">Vagas livres</span>
          <strong className="stat-mini__value">{totalDisponiveis}</strong>
        </article>
      </section>

      <section className="card table-card" aria-labelledby="tabela-title">
        <div className="table-toolbar">
          <h2 className="sr-only" id="tabela-title">
            Lista de reservas
          </h2>
          <div className="search">
            <SearchIcon />
            <input
              type="search"
              id="busca"
              placeholder="Buscar por placa, proprietário ou vaga..."
              aria-label="Buscar reservas"
              value={busca}
              onChange={(evento) => setBusca(evento.target.value)}
            />
          </div>
          <span className="table-toolbar__count">{contador}</span>
        </div>

        <div className="table-wrap">
          {quantidade > 0 && (
            <table className="tabela" id="tabela-vagas">
              <thead>
                <tr>
                  <th scope="col">Vaga</th>
                  <th scope="col">Placa</th>
                  <th scope="col">Proprietário</th>
                  <th scope="col">Apto / Bloco</th>
                  <th scope="col">Modelo</th>
                  <th scope="col">Cor</th>
                  <th scope="col" className="text-right">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody>
                {reservasFiltradas.map((reserva) => (
                  <tr key={reserva.id}>
                    <td>
                      <span className="pill">
                        Vaga {Formatadores.vaga(reserva.vaga)}
                      </span>
                    </td>
                    <td>
                      <span className="plate">{reserva.placa}</span>
                    </td>
                    <td>{reserva.proprietario}</td>
                    <td>
                      Apto {reserva.apartamento} · Bloco {reserva.bloco}
                    </td>
                    <td>{reserva.modelo}</td>
                    <td>{reserva.cor}</td>
                    <td className="text-right">
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label={`Remover reserva da vaga ${reserva.vaga}`}
                        title="Remover reserva"
                        onClick={() => setReservaParaRemover(reserva)}
                      >
                        <TrashIcon />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {quantidade === 0 && (
            <div className="empty-state">
              <span className="empty-state__icon" aria-hidden="true">
                <CarIcon />
              </span>
              <h2>
                {reservas.length === 0
                  ? 'Nenhuma reserva cadastrada'
                  : 'Nenhuma reserva encontrada'}
              </h2>
              <p>
                {reservas.length === 0
                  ? 'Cadastre a primeira reserva para começar a controlar o estacionamento.'
                  : 'Ajuste os termos da busca ou cadastre uma nova reserva.'}
              </p>
              <Link className="btn btn--primary" to="/">
                Cadastrar reserva
              </Link>
            </div>
          )}
        </div>
      </section>

      <Modal
        open={Boolean(reservaParaRemover)}
        variant="perigo"
        title="Remover reserva?"
        message={
          reservaParaRemover
            ? `A reserva da vaga ${Formatadores.vaga(reservaParaRemover.vaga)} (${reservaParaRemover.placa}) de ${reservaParaRemover.proprietario} será removida. Essa ação não pode ser desfeita.`
            : ''
        }
        onClose={() => setReservaParaRemover(null)}
      >
        <button
          type="button"
          className="btn btn--secondary"
          onClick={() => setReservaParaRemover(null)}
        >
          Cancelar
        </button>
        <button
          type="button"
          className="btn btn--perigo"
          onClick={confirmarRemocao}
        >
          Remover
        </button>
      </Modal>

      <Toast message={toast} onClose={fecharToast} />
    </main>
  );
}
