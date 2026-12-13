
function Participants({
  filteredParticipants,
  search,
  setSearch,
  showForm,
  editingId,
  participantForm,
  setParticipantForm,
  saveParticipant,
  openParticipantForm,
  editParticipant,
  deleteParticipant,
  setShowForm
}) {
  return (
    <section className="events-section">
      <div className="section-heading">
        <div>
          <h2>Administración de participantes</h2>
          <p>Registra y administra los datos de los participantes.</p>
        </div>

        <button className="primary-button" onClick={openParticipantForm}>
          + Nuevo participante
        </button>
      </div>

      <input
        className="search-input"
        placeholder="Buscar por nombre o correo..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {showForm && (
        <form className="event-form" onSubmit={saveParticipant}>
          <h2>
            {editingId !== null ? 'Editar participante' : 'Registrar participante'}
          </h2>

          <label>Nombre completo</label>
          <input
            required
            value={participantForm.name}
            onChange={e => setParticipantForm({
              ...participantForm,
              name: e.target.value
            })}
          />

          <label>Correo electrónico</label>
          <input
            type="email"
            required
            value={participantForm.email}
            onChange={e => setParticipantForm({
              ...participantForm,
              email: e.target.value
            })}
          />

          <label>Teléfono</label>
          <input
            required
            value={participantForm.phone}
            onChange={e => setParticipantForm({
              ...participantForm,
              phone: e.target.value
            })}
          />

          <label>Carrera profesional</label>
          <input
            required
            value={participantForm.career}
            onChange={e => setParticipantForm({
              ...participantForm,
              career: e.target.value
            })}
          />

          <div className="form-actions">
            <button className="primary-button" type="submit">
              Guardar participante
            </button>

            <button
              className="cancel-button"
              type="button"
              onClick={() => setShowForm(false)}
            >
              Cancelar
            </button>
          </div>
        </form>
      )}

      <div className="participants-list">
        {filteredParticipants.map(participant => (
          <article className="participant-card" key={participant.id}>
            <div className="participant-avatar">
              {participant.name.charAt(0).toUpperCase()}
            </div>

            <div className="participant-details">
              <h3>{participant.name}</h3>
              <p>{participant.email}</p>
              <p>{participant.phone} · {participant.career}</p>
            </div>

            <div className="event-actions">
              <button onClick={() => editParticipant(participant)}>
                Editar
              </button>

              <button onClick={() => deleteParticipant(participant.id)}>
                Eliminar
              </button>
            </div>
          </article>
        ))}

        {filteredParticipants.length === 0 && (
          <p className="empty-message">
            Todavía no hay participantes registrados.
          </p>
        )}
      </div>
    </section>
  )
}

export default Participants
