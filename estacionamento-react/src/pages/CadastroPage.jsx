import { useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from '../components/Modal';
import { SaveIcon } from '../components/Icons';
import { useParking } from '../context/ParkingContext';
import { Formatadores } from '../utils/Formatadores';

const FORMULARIO_INICIAL = {
  placa: '',
  proprietario: '',
  apartamento: '',
  bloco: '',
  modelo: '',
  cor: '',
  vaga: '',
};

export default function CadastroPage() {
  const {
    totalVagas,
    totalOcupadas,
    totalDisponiveis,
    percentualDisponivel,
    vagasDisponiveis,
    salvar,
  } = useParking();

  const [formulario, setFormulario] = useState(FORMULARIO_INICIAL);
  const [erro, setErro] = useState('');
  const [reservaCadastrada, setReservaCadastrada] = useState(null);

  function handleChange(evento) {
    const { name, value } = evento.target;

    setFormulario((atual) => ({
      ...atual,
      [name]:
        name === 'placa'
          ? Formatadores.normalizarPlaca(value)
          : name === 'bloco'
            ? value.toUpperCase()
            : value,
    }));
  }

  function handleSubmit(evento) {
    evento.preventDefault();
    setErro('');

    try {
      const reserva = salvar({
        ...formulario,
        vaga: Number(formulario.vaga),
      });

      console.log('Dados do formulário de reserva:', reserva.toJSON());
      setFormulario(FORMULARIO_INICIAL);
      setReservaCadastrada(reserva);
    } catch (excecao) {
      setErro(excecao.message);
    }
  }

  function handleReset() {
    setFormulario(FORMULARIO_INICIAL);
    setErro('');
  }

  return (
    <main className="container page">
      <div className="page__header">
        <div className="page__heading">
          <span className="eyebrow">Reserva de vaga</span>
          <h1>Cadastro de reserva</h1>
          <p>
            Preencha os dados do proprietário e do veículo, escolha uma vaga
            livre e confirme a reserva.
          </p>
        </div>
        <span className="badge">
          {totalDisponiveis} de {totalVagas} vagas disponíveis
        </span>
      </div>

      <div className="layout-cadastro">
        <section className="card form-card" aria-labelledby="form-title">
          <form id="form-reserva" onSubmit={handleSubmit} noValidate>
            <fieldset className="form-section">
              <legend id="form-title">Dados do proprietário</legend>
              <div className="form-grid">
                <div className="field field--full">
                  <label htmlFor="proprietario">Nome do proprietário</label>
                  <input
                    type="text"
                    id="proprietario"
                    name="proprietario"
                    placeholder="Ex.: Maria Oliveira"
                    maxLength="80"
                    autoComplete="name"
                    value={formulario.proprietario}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="apartamento">Número do apartamento</label>
                  <input
                    type="text"
                    id="apartamento"
                    name="apartamento"
                    placeholder="Ex.: 302"
                    maxLength="10"
                    value={formulario.apartamento}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="bloco">Bloco do apartamento</label>
                  <input
                    type="text"
                    id="bloco"
                    name="bloco"
                    placeholder="Ex.: B"
                    maxLength="10"
                    value={formulario.bloco}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </fieldset>

            <fieldset className="form-section">
              <legend>Dados do veículo</legend>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="placa">Placa do veículo</label>
                  <input
                    type="text"
                    id="placa"
                    name="placa"
                    placeholder="ABC1D23"
                    maxLength="8"
                    autoComplete="off"
                    spellCheck="false"
                    value={formulario.placa}
                    onChange={handleChange}
                    required
                  />
                  <small className="field__hint">
                    Formatos aceitos: ABC1D23 (Mercosul) ou ABC-1234.
                  </small>
                </div>
                <div className="field">
                  <label htmlFor="modelo">Modelo do veículo</label>
                  <input
                    type="text"
                    id="modelo"
                    name="modelo"
                    placeholder="Ex.: Honda Civic"
                    maxLength="60"
                    value={formulario.modelo}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="cor">Cor do veículo</label>
                  <input
                    type="text"
                    id="cor"
                    name="cor"
                    list="lista-cores"
                    placeholder="Ex.: Prata"
                    maxLength="30"
                    value={formulario.cor}
                    onChange={handleChange}
                    required
                  />
                  <datalist id="lista-cores">
                    <option value="Branco" />
                    <option value="Preto" />
                    <option value="Prata" />
                    <option value="Cinza" />
                    <option value="Vermelho" />
                    <option value="Azul" />
                    <option value="Verde" />
                    <option value="Amarelo" />
                    <option value="Laranja" />
                  </datalist>
                </div>
                <div className="field">
                  <label htmlFor="vaga">Número da vaga</label>
                  <select
                    id="vaga"
                    name="vaga"
                    value={formulario.vaga}
                    onChange={handleChange}
                    disabled={vagasDisponiveis.length === 0}
                    required
                  >
                    <option value="">
                      {vagasDisponiveis.length
                        ? 'Selecione uma vaga'
                        : 'Nenhuma vaga disponível'}
                    </option>
                    {vagasDisponiveis.map((numero) => (
                      <option key={numero} value={numero}>
                        Vaga {Formatadores.vaga(numero)} — livre
                      </option>
                    ))}
                  </select>
                  <small className="field__hint">
                    Apenas vagas livres são exibidas.
                  </small>
                </div>
              </div>
            </fieldset>

            {erro && (
              <div className="form-erro" role="alert">
                {erro}
              </div>
            )}

            <div className="form-actions">
              <button
                type="button"
                className="btn btn--ghost"
                onClick={handleReset}
              >
                Limpar formulário
              </button>
              <button
                type="submit"
                className="btn btn--primary"
                id="btn-salvar"
                disabled={vagasDisponiveis.length === 0}
              >
                <SaveIcon />
                Salvar reserva
              </button>
            </div>
          </form>
        </section>

        <aside className="layout-cadastro__aside">
          <section className="card stat-card" aria-labelledby="stat-title">
            <h2 id="stat-title">Disponibilidade de vagas</h2>
            <div className="stat-card__value">
              <span>{totalDisponiveis}</span>
              <small>vagas livres</small>
            </div>
            <div className="progress" aria-hidden="true">
              <span
                className="progress__bar"
                style={{ width: `${percentualDisponivel}%` }}
              />
            </div>
            <p className="stat-card__legend">
              <strong>{totalOcupadas}</strong> de{' '}
              <strong>{totalVagas}</strong> vagas ocupadas
            </p>
            <Link
              className="btn btn--outline btn--block"
              to="/disponiveis"
            >
              Ver vagas disponíveis
            </Link>
          </section>

          <section className="card tips-card">
            <h2>Antes de salvar</h2>
            <ul>
              <li>Confira a placa do veículo e a vaga escolhida.</li>
              <li>Cada vaga aceita apenas uma reserva ativa.</li>
              <li>
                O cadastro fica salvo neste navegador para consulta na tela de
                vagas cadastradas.
              </li>
            </ul>
          </section>
        </aside>
      </div>

      <Modal
        open={Boolean(reservaCadastrada)}
        variant="sucesso"
        title="Reserva cadastrada com sucesso!"
        message={
          reservaCadastrada
            ? `A vaga ${Formatadores.vaga(reservaCadastrada.vaga)} foi reservada para ${reservaCadastrada.proprietario} (placa ${reservaCadastrada.placa}). Os dados foram registrados.`
            : ''
        }
        onClose={() => setReservaCadastrada(null)}
      >
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => setReservaCadastrada(null)}
        >
          Entendi
        </button>
      </Modal>
    </main>
  );
}
