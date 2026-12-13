
function Registrations({
  filteredRegistrations,
  participants,
  events,
  search,
  setSearch,
  showForm,
  registrationForm,
  setRegistrationForm,
  saveRegistration,
  openRegistrationForm,
  cancelRegistration,
  setShowForm
}) {
  return (
    <section className="events-section">
      <div className="section-heading">
        <div>
          <h2>Gestión de inscripciones</h2>
          <p>Inscribe participantes en los eventos universitarios.</p>
        </div>

        <button
          className="primary-button"
          onClick={openRegistrationForm}
        >
          + Nueva inscripción
        </button>
      </div>

      {showForm && (
        <form className="event-form" onSubmit={saveRegistration}>
          <h2>Registrar inscripción</h2>

          <label>Seleccionar participante</label>
          <select
            required
            value={registrationForm.participantId}
            onChange={e => setRegistrationForm({
              ...registrationForm,
              participantId: e.target.value
            })}
          >
            <option value="">Selecciona un participante</option>

            {participants.map(participant => (
              <option key={participant.id} value={participant.id}>
                {participant.name} - {participant.email}
              </option>
            ))}
          </select>

          <label>Seleccionar evento</label>
          <select
            required
            value={registrationForm.eventId}
            onChange={e => setRegistrationForm({
              ...registrationForm,
              eventId: e.target.value
            })}
          >
            <option value="">Selecciona un evento</option>

            {events
              .filter(event => event.status !== 'Finalizado')
              .map(event => (
                <option key={event.id} value={event.id}>
                  {event.title}
                </option>
              ))}
          </select>

          <div className="form-actions">
            <button
              className="primary-button"
              type="submit"
              disabled={participants.length === 0 || events.length === 0}
            >
              Confirmar inscripción
            </button>

            <button
              className="cancel-button"
              type="button"
              onClick={() => setShowForm(false)}
            >
              Cancelar
            </button>
          </div>

          {participants.length === 0 && (
            <p>Primero debes registrar participantes.</p>
          )}

          {events.length === 0 && (
            <p>Primero debes registrar eventos.</p>
          )}
        </form>
      )}

      <input
        className="search-input"
        placeholder="Buscar por participante o evento..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <div className="participants-list">
        {filteredRegistrations.map(registration => {
          const participant = participants.find(
            p => p.id === registration.participantId
          )

          const event = events.find(
            e => e.id === registration.eventId
          )

          return (
            <article className="participant-card" key={registration.id}>
              <div className="participant-avatar">✓</div>

              <div className="participant-details">
                <h3>{participant?.name || 'Participante no disponible'}</h3>
                <p>{event?.title || 'Evento no disponible'}</p>
                <p>
                  Inscripción: {registration.date} · {registration.status}
                </p>
              </div>

              <div className="event-actions">
                <button onClick={() => cancelRegistration(registration.id)}>
                  Cancelar inscripción
                </button>
              </div>
            </article>
          )
        })}

        {filteredRegistrations.length === 0 && (
          <p className="empty-message">
            Todavía no hay inscripciones registradas.
          </p>
        )}
      </div>
    </section>
  )
}

export default Registrations
