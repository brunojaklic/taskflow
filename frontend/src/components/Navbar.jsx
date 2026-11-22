function Navbar({ currentUser, onRoleChange, activeView, onViewChange, logsCount }) {
  const isAdmin = currentUser.role === 'Admin';

  return (
    <nav className="navbar navbar-expand-lg navbar-dark tf-navbar sticky-top shadow-sm">
      <div className="container-fluid px-3 px-lg-4">
        {/* Brand */}
        <a
          className="navbar-brand d-flex align-items-center gap-2 fw-bold"
          href="#kanban"
          onClick={(e) => {
            e.preventDefault();
            onViewChange('board');
          }}
        >
          <span className="tf-brand-icon">
            <i className="bi bi-kanban-fill"></i>
          </span>
          <span>TaskFlow</span>
        </a>

        {/* Bootstrap 5 Hamburger gumb za mobilne uređaje */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#taskflowNavbar"
          aria-controls="taskflowNavbar"
          aria-expanded="false"
          aria-label="Otvori ili zatvori navigacijski izbornik"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Sadržaj navigacije */}
        <div className="collapse navbar-collapse" id="taskflowNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-3">
            <li className="nav-item">
              <button
                type="button"
                className={`nav-link btn btn-link text-decoration-none px-2 ${
                  activeView === 'board' ? 'active fw-semibold text-white' : ''
                }`}
                onClick={() => onViewChange('board')}
              >
                <i className="bi bi-columns-gap me-1"></i>
                Kanban ploča
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className={`nav-link btn btn-link text-decoration-none px-2 ${
                  activeView === 'logs' ? 'active fw-semibold text-white' : ''
                }`}
                onClick={() => onViewChange('logs')}
              >
                <i className="bi bi-clock-history me-1"></i>
                Evidencija aktivnosti
                <span className="badge rounded-pill bg-primary ms-2">{logsCount}</span>
              </button>
            </li>
          </ul>

          {/* Desna strana: prikaz korisnika + prebacivanje uloge Admin / Member */}
          <div className="d-flex flex-column flex-lg-row align-items-start align-items-lg-center gap-3 pt-2 pt-lg-0 border-top border-secondary border-opacity-25 border-lg-0">
            {/* Trenutno prijavljeni korisnik */}
            <div className="d-flex align-items-center gap-2 text-white">
              <span className="tf-avatar">{currentUser.initials}</span>
              <div className="lh-sm">
                <div className="small fw-semibold">
                  {currentUser.name}{' '}
                  <span
                    className={`badge ms-1 ${
                      isAdmin ? 'bg-danger' : 'bg-info text-dark'
                    }`}
                  >
                    {currentUser.role}
                  </span>
                </div>
                <div className="text-secondary" style={{ fontSize: '0.75rem' }}>
                  {currentUser.roleLabel}
                </div>
              </div>
            </div>

            {/* Prekidač uloga za demo */}
            <div
              className="btn-group btn-group-sm"
              role="group"
              aria-label="Prebacivanje korisničke uloge"
            >
              <button
                type="button"
                className={`btn ${
                  isAdmin ? 'btn-danger fw-semibold' : 'btn-outline-light'
                }`}
                onClick={() => onRoleChange('Admin')}
              >
                <i className="bi bi-shield-lock-fill me-1"></i>
                Admin
              </button>
              <button
                type="button"
                className={`btn ${
                  !isAdmin ? 'btn-info text-dark fw-semibold' : 'btn-outline-light'
                }`}
                onClick={() => onRoleChange('Member')}
              >
                <i className="bi bi-person-fill me-1"></i>
                Member
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;