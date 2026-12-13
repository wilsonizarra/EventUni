
function Sidebar({ activePage, changePage }) {
  const menuItems = [
    'Inicio',
    'Eventos',
    'Participantes',
    'Inscripciones'
  ]

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">U</div>
        <div>
          <h2>EventUni</h2>
          <span>Gestión universitaria</span>
        </div>
      </div>

      <p className="menu-label">MENÚ PRINCIPAL</p>

      <nav className="navigation">
        {menuItems.map(item => (
          <button
            key={item}
            className={
              activePage === item
                ? 'nav-item active'
                : 'nav-item'
            }
            onClick={() => changePage(item)}
          >
            <span className="nav-dot"></span>
            {item}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="user-avatar">AD</div>
        <div>
          <strong>Administrador</strong>
          <span>Panel de gestión</span>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
