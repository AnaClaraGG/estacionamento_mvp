import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { PlusIcon } from '../components/Icons';
import { useParking } from '../context/ParkingContext';
import { Formatadores } from '../utils/Formatadores';

export default function DisponiveisPage() {
  const {
    totalVagas,
    totalDisponiveis,
    totalOcupadas,
    percentualDisponivel,
    vagasOcupadas,
  } = useParking();

  const numerosDasVagas = useMemo(
    () => Array.from({ length: totalVagas }, (_, indice) => indice + 1),
    [totalVagas]
  );

  const ocupadas = useMemo(() => new Set(vagasOcupadas), [vagasOcupadas]);

  return (
    <main className="container page">
      <div className="page__header">
        <div className="page__heading">
          <span className="eyebrow">Disponibilidade</span>
          <h1>Vagas disponíveis</h1>
          <p>
            Mapa atualizado do estacionamento. As vagas destacadas em verde
            estão livres para reserva.
          </p>
        </div>
        <Link className="btn btn--primary" to="/">
          <PlusIcon />
          Nova reserva
        </Link>
      </div>

      <section className="stats-row" aria-label="Resumo da disponibilidade">
        <article className="card stat-mini">
          <span className="stat-mini__label">Total de vagas</span>
          <strong className="stat-mini__value">{totalVagas}</strong>
        </article>
        <article className="card stat-mini stat-mini--success">
          <span className="stat-mini__label">Disponíveis</span>
          <strong className="stat-mini__value">{totalDisponiveis}</strong>
        </article>
        <article className="card stat-mini stat-mini--warning">
          <span className="stat-mini__label">Ocupadas</span>
          <strong className="stat-mini__value">{totalOcupadas}</strong>
        </article>
        <article className="card stat-mini">
          <span className="stat-mini__label">Disponibilidade</span>
          <strong className="stat-mini__value">{percentualDisponivel}%</strong>
        </article>
      </section>

      <section className="card map-card" aria-labelledby="mapa-title">
        <div className="map-card__header">
          <div>
            <h2 id="mapa-title">Mapa de vagas</h2>
            <p className="map-card__sub">
              {totalDisponiveis} vagas livres de {totalVagas} ·{' '}
              {percentualDisponivel}% de disponibilidade
            </p>
          </div>
          <div className="legend" aria-label="Legenda">
            <span>
              <i className="dot dot--free" /> Disponível
            </span>
            <span>
              <i className="dot dot--busy" /> Ocupada
            </span>
          </div>
        </div>

        <div className="progress progress--lg" aria-hidden="true">
          <span
            className="progress__bar"
            style={{ width: `${percentualDisponivel}%` }}
          />
        </div>

        <div className="grid-vagas">
          {numerosDasVagas.map((numero) => {
            const livre = !ocupadas.has(numero);

            return (
              <div
                key={numero}
                className={`vaga ${livre ? 'vaga--livre' : 'vaga--ocupada'}`}
                aria-label={`Vaga ${Formatadores.vaga(numero)}: ${livre ? 'disponível' : 'ocupada'}`}
              >
                <span className="vaga__numero">
                  {Formatadores.vaga(numero)}
                </span>
                <span className="vaga__status">
                  {livre ? 'Livre' : 'Ocupada'}
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
