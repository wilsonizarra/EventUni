
function Dashboard({ events, participants, registrations, changePage }) {
  const upcomingEvents = events.filter(
    event => event.date >= new Date().toISOString().slice(0, 10)
  )

  return (
    <>
      <section className="welcome-section">
        <div>
          <span className="welcome-tag">PLATAFORMA UNIVERSITARIA</span>
          <h2>¡Bienvenido a EventUni!</h2>
          <p>
            Organiza eventos académicos y gestiona las inscripciones
            desde un solo lugar.
          </p>
        </div>
        <div className="welcome-decoration">✦</div>
      </section>

      <section className="stats-grid">
        <article className="stat-card">
          <div className="stat-icon purple">▣</div>
          <span>Total de eventos</span>
          <strong>{events.length}</strong>
          <small>Eventos registrados</small>
        </article>

        <article className="stat-card">
          <div className="stat-icon blue">◷</div>
          <span>Próximos eventos</span>
          <strong>{upcomingEvents.length}</strong>
          <small>Por realizarse</small>
        </article>

        <article className="stat-card">
          <div className="stat-icon green">♙</div>
          <span>Participantes</span>
          <strong>{participants.length}</strong>
          <small>Registrados en el sistema</small>
        </article>

        <article className="stat-card">
          <div className="stat-icon orange">✓</div>
          <span>Inscripciones</span>
          <strong>{registrations.length}</strong>
          <small>Inscripciones realizadas</small>
        </article>
      </section>

      <section className="events-section">
        <div className="section-heading">
          <div>
            <h2>Próximos eventos</h2>
            <p>Actividades académicas programadas.</p>
          </div>

          <button
            className="primary-button"
            onClick={() => changePage('Eventos')}
          >
            Ver eventos →
          </button>
        </div>

        <div className="events-grid">
          {events.slice(0, 3).map(event => (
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
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

export default Dashboard
