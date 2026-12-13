
function Header({ activePage }) {
  return (
    <header className="topbar">
      <div>
        <span className="breadcrumb">
          Plataforma / {activePage}
        </span>
        <h1>{activePage}</h1>
      </div>

      <div className="topbar-right">
        <span className="today">Gestión académica</span>
        <div className="profile-avatar">AD</div>
      </div>
    </header>
  )
}

export default Header
