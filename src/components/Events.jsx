
function Events({
  events,
  filteredEvents,
  search,
  setSearch,
  showForm,
  editingId,
  eventForm,
  setEventForm,
  saveEvent,
  openEventForm,
  editEvent,
  deleteEvent,
  setShowForm
}) {
  return (
    <section className="events-section">
      <div className="section-heading">
        <div>
          <h2>Administración de eventos</h2>
          <p>Registra, consulta, busca, edita y elimina eventos.</p>
        </div>
        <button className="primary-button" onClick={openEventForm}>
          + Nuevo evento
        </button>
      </div>

      <input
        className="search-input"
        placeholder="Buscar evento por nombre..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {showForm && (
        <form className="event-form" onSubmit={saveEvent}>
          <h2>{editingId !== null ? 'Editar evento' : 'Registrar evento'}</h2>

          <label>Nombre del evento</label>
          <input
            required
            value={eventForm.title}
            onChange={e => setEventForm({ ...eventForm, title: e.target.value })}
          />

          <label>Categoría</label>
          <select
            value={eventForm.category}
            onChange={e => setEventForm({ ...eventForm, category: e.target.value })}
          >
            <option>Conferencia</option>
            <option>Taller</option>
            <option>Seminario</option>
            <option>Tecnología</option>
            <option>Académico</option>
          </select>

          <label>Fecha</label>
          <input
            type="date"
            required
            value={eventForm.date}
            onChange={e => setEventForm({ ...eventForm, date: e.target.value })}
          />

          <label>Lugar</label>
          <input
            required
            value={eventForm.place}
            onChange={e => setEventForm({ ...eventForm, place: e.target.value })}
          />

          <label>Estado</label>
          <select
            value={eventForm.status}
            onChange={e => setEventForm({ ...eventForm, status: e.target.value })}
          >
            <option>Inscripciones abiertas</option>
            <option>Próximo</option>
            <option>Finalizado</option>
          </select>

          <div className="form-actions">
            <button className="primary-button" type="submit">
              Guardar evento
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

      <div className="events-grid">
        {filteredEvents.map(event => (
          <article className="event-card" key={event.id}>
            <div className="event-banner">
              <span>{event.category}</span>
              <div className="event-symbol">✦</div>
            </div>

            <div className="event-info">
              <span className="event-status">{event.status}</span>
              <h3>{event.title}</h3>
              <p>▦ {event.date}</p>
              <p>⌖ {event.place}</p>

              <div className="event-actions">
                <button onClick={() => editEvent(event)}>Editar</button>
                <button onClick={() => deleteEvent(event.id)}>Eliminar</button>
              </div>
            </div>
          </article>
        ))}

        {filteredEvents.length === 0 && (
          <p className="empty-message">No se encontraron eventos.</p>
        )}
      </div>
    </section>
  )
}

export default Events
