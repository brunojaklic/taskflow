function ActivityLog({ logs, mode = 'sidebar', onOpenFullTable }) {
  if (mode === 'table') {
    return (
      <section className="card border-0 shadow-sm" aria-labelledby="activity-table-title">
        <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
          <div>
            <h2 id="activity-table-title" className="h5 fw-bold mb-1">
              Evidencija aktivnosti na projektu (Activity Log)
            </h2>
            <p className="text-muted small mb-0">
              Kronološki pregled svih promjena unutar sprinta Q4 Nadogradnja sustava.
            </p>
          </div>
          <span className="badge bg-primary rounded-pill fs-6">{logs.length} zapisa</span>
        </div>

        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th scope="col">ID zapisa</th>
                <th scope="col">Vrijeme</th>
                <th scope="col">Korisnik</th>
                <th scope="col">Uloga</th>
                <th scope="col">Vrsta akcije</th>
                <th scope="col">Povezani zadatak</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id}>
                  <td className="fw-semibold text-muted small">{log.id}</td>
                  <td className="small text-nowrap">{log.timestamp}</td>
                  <td className="fw-medium">{log.user}</td>
                  <td>
                    <span
                      className={`badge ${
                        log.role === 'Admin' ? 'bg-danger' : 'bg-info text-dark'
                      }`}
                    >
                      {log.role}
                    </span>
                  </td>
                  <td>{log.action}</td>
                  <td className="fw-medium">{log.taskTitle}</td>
                  <td>
                    <span className="badge bg-secondary bg-opacity-75">
                      {log.newStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  return (
    <aside className="activity-sidebar shadow-sm p-3" aria-labelledby="activity-sidebar-title">
      <div className="d-flex justify-content-between align-items-center pb-2 mb-3 border-bottom">
        <h2 id="activity-sidebar-title" className="h6 fw-bold mb-0">
          <i className="bi bi-activity text-primary me-2"></i>
          Activity Log
        </h2>
        <span className="badge bg-light text-dark border">{logs.length}</span>
      </div>

      <div className="activity-feed-list pe-1">
        {logs.map((log) => (
          <div
            key={log.id}
            className={`activity-item action-${log.actionType || 'status'}`}
          >
            <div className="d-flex justify-content-between align-items-center mb-1">
              <strong className="small">{log.user}</strong>
              <span className="text-muted" style={{ fontSize: '0.72rem' }}>
                {log.timestamp}
              </span>
            </div>
            <p className="small mb-1 text-secondary">
              <span className="fw-semibold text-dark">{log.action}:</span>{' '}
              <em>{log.taskTitle}</em>
            </p>
            <div className="d-flex justify-content-between align-items-center">
              <span className="badge bg-light text-dark border" style={{ fontSize: '0.7rem' }}>
                {log.newStatus}
              </span>
              <span className="text-muted" style={{ fontSize: '0.7rem' }}>
                {log.id}
              </span>
            </div>
          </div>
        ))}
      </div>

      {onOpenFullTable && (
        <div className="pt-2 mt-2 border-top text-center">
          <button
            type="button"
            className="btn btn-sm btn-link text-decoration-none fw-semibold"
            onClick={onOpenFullTable}
          >
            Otvori punu tablicu aktivnosti <i className="bi bi-arrow-right"></i>
          </button>
        </div>
      )}
    </aside>
  );
}

export default ActivityLog;