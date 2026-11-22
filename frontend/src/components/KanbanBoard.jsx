import { useEffect, useState } from 'react';
import { STATUS_CONFIG } from '../data/mockData';
import TaskCard from './TaskCard';

const COLUMNS = ['todo', 'in_progress', 'done'];

function KanbanBoard({
  tasks,
  statusFilter,
  isAdmin,
  onAdvanceStatus,
  onEditTask,
  onDeleteTask,
}) {
  const [activeMobileTab, setActiveMobileTab] = useState('todo');

  // Ako korisnik na mobitelu filtrira konkretan status, automatski prebaci aktivni tab
  useEffect(() => {
    if (statusFilter !== 'all') {
      setActiveMobileTab(statusFilter);
    }
  }, [statusFilter]);

  const getTasksByStatus = (statusKey) =>
    tasks.filter((task) => task.status === statusKey);

  const renderColumnContent = (statusKey) => {
    const colInfo = STATUS_CONFIG[statusKey];
    const columnTasks = getTasksByStatus(statusKey);

    return (
      <section
        className={`kanban-column kanban-column-${statusKey} h-100`}
        aria-labelledby={`col-heading-${statusKey}`}
      >
        <header className="kanban-column-header">
          <div>
            <h3 id={`col-heading-${statusKey}`} className="h6 fw-bold mb-0">
              {colInfo.label}
            </h3>
            <small className="text-muted">{colInfo.sublabel}</small>
          </div>
          <span className={`badge rounded-pill ${colInfo.badgeClass}`}>
            {columnTasks.length}
          </span>
        </header>

        <div className="flex-grow-1">
          {columnTasks.length === 0 ? (
            <div className="text-center text-muted py-5 px-2 border border-dashed rounded-3 bg-white bg-opacity-50">
              <i className="bi bi-inbox fs-3 d-block mb-2 opacity-50"></i>
              <p className="small mb-0">Nema zadataka u ovom stupcu.</p>
            </div>
          ) : (
            columnTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                isAdmin={isAdmin}
                onAdvanceStatus={onAdvanceStatus}
                onEdit={onEditTask}
                onDelete={onDeleteTask}
              />
            ))
          )}
        </div>
      </section>
    );
  };

  return (
    <div>
      {/* MOBILNI PRIKAZ (< md): Tab navigacija po stupcima */}
      <div className="d-md-none">
        <ul
          className="nav nav-pills nav-fill gap-2 mb-3 mobile-kanban-tabs"
          role="tablist"
        >
          {COLUMNS.map((statusKey) => {
            const colInfo = STATUS_CONFIG[statusKey];
            const count = getTasksByStatus(statusKey).length;
            const isActive = activeMobileTab === statusKey;

            return (
              <li className="nav-item" role="presentation" key={statusKey}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`nav-link py-2 px-1 ${isActive ? 'active shadow-sm' : ''}`}
                  onClick={() => setActiveMobileTab(statusKey)}
                >
                  <span className="d-block">{colInfo.label}</span>
                  <span
                    className={`badge rounded-pill mt-1 ${
                      isActive ? 'bg-white text-dark' : 'bg-secondary'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div>{renderColumnContent(activeMobileTab)}</div>
      </div>

      {/* DESKTOP / TABLET PRIKAZ (>= md): 3 stupca jedan pokraj drugog */}
      <div className="d-none d-md-flex row g-3">
        {COLUMNS.map((statusKey) => (
          <div className="col-md-4" key={statusKey}>
            {renderColumnContent(statusKey)}
          </div>
        ))}
      </div>
    </div>
  );
}

export default KanbanBoard;