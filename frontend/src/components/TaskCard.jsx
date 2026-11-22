import { PRIORITY_CONFIG, STATUS_CONFIG } from '../data/mockData';

function formatCroatianDate(dateStr) {
  if (!dateStr) return 'Nije definiran';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}.${parts[1]}.${parts[0]}.`;
}

function TaskCard({ task, isAdmin, onAdvanceStatus, onEdit, onDelete }) {
  const priorityInfo = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium;
  const statusInfo = STATUS_CONFIG[task.status] || STATUS_CONFIG.todo;

  return (
    <article
      className={`card task-card priority-${task.priority} mb-3 border-0 shadow-sm`}
      aria-labelledby={`task-title-${task.id}`}
    >
      <div className="card-body p-3">
        {/* Gornji red: prioritet i ID */}
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className={`badge ${priorityInfo.badgeClass}`}>
            {priorityInfo.label} prioritet
          </span>
          <span className="text-muted small fw-medium">#{task.id}</span>
        </div>

        {/* Naziv i opis */}
        <h4 id={`task-title-${task.id}`} className="h6 fw-bold mb-2 text-dark">
          {task.title}
        </h4>
        <p className="task-desc mb-3">{task.description}</p>

        {/* Meta podaci: izvršitelj i rok */}
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 text-muted small pb-2 mb-2 border-bottom">
          <span>
            <i className="bi bi-person-circle me-1 text-primary"></i>
            {task.assignee}
          </span>
          <span>
            <i className="bi bi-calendar-event me-1"></i>
            {formatCroatianDate(task.deadline)}
          </span>
        </div>

        {/* Gumbi za akcije */}
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
          {/* Brza promjena statusa (pomicanje u sljedeći stupac) */}
          <button
            type="button"
            className="btn btn-sm btn-outline-primary d-inline-flex align-items-center gap-1"
            onClick={() => onAdvanceStatus(task.id)}
            title={`Premjesti u ${STATUS_CONFIG[statusInfo.nextStatus].label}`}
          >
            {task.status === 'done' ? (
              <i className="bi bi-arrow-counterclockwise"></i>
            ) : (
              <i className="bi bi-arrow-right-circle"></i>
            )}
            <span>{statusInfo.nextButtonLabel}</span>
          </button>

          <div className="d-flex align-items-center gap-1">
            {/* Gumb za uređivanje */}
            <button
              type="button"
              className="btn btn-sm btn-light border text-secondary"
              onClick={() => onEdit(task)}
              title="Uredi zadatak"
              aria-label={`Uredi zadatak ${task.title}`}
            >
              <i className="bi bi-pencil-square"></i>
            </button>

            {/* Gumb za brisanje — VIDLJIV SAMO ZA ULOGU "Admin" */}
            {isAdmin && (
              <button
                type="button"
                className="btn btn-sm btn-outline-danger"
                onClick={() => onDelete(task.id)}
                title="Obriši zadatak (samo Admin)"
                aria-label={`Obriši zadatak ${task.title}`}
              >
                <i className="bi bi-trash3-fill"></i>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default TaskCard;