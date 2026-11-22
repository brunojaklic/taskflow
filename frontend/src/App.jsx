import { useMemo, useRef, useState } from 'react';
import {
  INITIAL_ACTIVITY_LOGS,
  INITIAL_TASKS,
  MOCK_USERS,
  STATUS_CONFIG,
} from './data/mockData';
import Navbar from './components/Navbar';
import FilterBar from './components/FilterBar';
import KanbanBoard from './components/KanbanBoard';
import TaskModal from './components/TaskModal';
import ActivityLog from './components/ActivityLog';

function getCurrentTimestamp() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(now.getDate())}.${pad(now.getMonth() + 1)}.${now.getFullYear()}. ${pad(
    now.getHours()
  )}:${pad(now.getMinutes())}`;
}

function App() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [logs, setLogs] = useState(INITIAL_ACTIVITY_LOGS);
  const [currentRole, setCurrentRole] = useState('Admin');
  const [activeView, setActiveView] = useState('board'); // 'board' | 'logs'

  // Filter stanja
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  // Modal stanja
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Brojači za jedinstvene ID-jeve u memoriji
  const nextTaskIdRef = useRef(109);
  const nextLogIdRef = useRef(406);

  const currentUser = MOCK_USERS[currentRole];
  const isAdmin = currentUser.role === 'Admin';

  // Automatsko dodavanje zapisa u ActivityLog
  const addActivityLog = (actionType, action, taskTitle, newStatus) => {
    const newLog = {
      id: `#ACT-${nextLogIdRef.current++}`,
      timestamp: getCurrentTimestamp(),
      user: currentUser.name,
      role: currentUser.role,
      actionType,
      action,
      taskTitle,
      newStatus,
    };
    setLogs((prev) => [newLog, ...prev]);
  };

  // Filtrirani zadaci uživo
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(searchTerm.trim().toLowerCase());
      const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
      const matchesPriority =
        priorityFilter === 'all' || task.priority === priorityFilter;
      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tasks, searchTerm, statusFilter, priorityFilter]);

  // Brza promjena statusa (pomicanje kartice u sljedeći stupac)
  const handleAdvanceStatus = (taskId) => {
    const targetTask = tasks.find((t) => t.id === taskId);
    if (!targetTask) return;

    const nextStatusKey = STATUS_CONFIG[targetTask.status].nextStatus;
    const nextStatusLabel = STATUS_CONFIG[nextStatusKey].label;

    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, status: nextStatusKey } : task
      )
    );

    addActivityLog('status', 'Promjena stupca', targetTask.title, nextStatusLabel);
  };

  // Otvaranje modala za novi zadatak
  const handleOpenNewTask = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  // Otvaranje modala za uređivanje postojećeg zadatka
  const handleEditTask = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  // Spremanje novog ili uređenog zadatka
  const handleSaveTask = (taskFormData) => {
    const statusLabel = STATUS_CONFIG[taskFormData.status].label;

    if (editingTask) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingTask.id ? { ...task, ...taskFormData } : task
        )
      );
      addActivityLog('edit', 'Uređivanje zadatka', taskFormData.title, statusLabel);
    } else {
      const newTask = {
        id: nextTaskIdRef.current++,
        ...taskFormData,
      };
      setTasks((prev) => [newTask, ...prev]);
      addActivityLog('create', 'Kreiranje zadatka', newTask.title, statusLabel);
    }

    setIsModalOpen(false);
    setEditingTask(null);
  };

  // Brisanje zadatka (dozvoljeno samo za Admin ulogu)
  const handleDeleteTask = (taskId) => {
    if (!isAdmin) return;

    const targetTask = tasks.find((t) => t.id === taskId);
    if (!targetTask) return;

    const confirmed = window.confirm(
      `Jeste li sigurni da želite obrisati zadatak "${targetTask.title}"?`
    );
    if (!confirmed) return;

    setTasks((prev) => prev.filter((task) => task.id !== taskId));
    addActivityLog('delete', 'Brisanje zadatka', targetTask.title, 'Obrisano');

    if (editingTask?.id === taskId) {
      setIsModalOpen(false);
      setEditingTask(null);
    }
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
    setPriorityFilter('all');
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar
        currentUser={currentUser}
        onRoleChange={setCurrentRole}
        activeView={activeView}
        onViewChange={setActiveView}
        logsCount={logs.length}
      />

      <main className="container-fluid px-3 px-lg-4 py-4 flex-grow-1">
        {/* Zaglavlje sprinta i indikator aktivnih ovlasti */}
        <header className="d-flex flex-column flex-lg-row justify-content-between align-items-start align-items-lg-center gap-3 mb-4">
          <div>
            <h1 className="h3 fw-bold mb-1">Aktivni sprint: Q4 Nadogradnja sustava</h1>
            <p className="text-muted mb-0">
              Upravljajte zadacima u stvarnom vremenu — sve promjene automatski se
              bilježe u lokalni Activity Log.
            </p>
          </div>

          <div
            className={`alert mb-0 py-2 px-3 small d-flex align-items-center gap-2 ${
              isAdmin ? 'alert-danger' : 'alert-info'
            }`}
            role="status"
          >
            <i
              className={`bi ${
                isAdmin ? 'bi-shield-check' : 'bi-info-circle-fill'
              } fs-6`}
            ></i>
            <span>
              {isAdmin
                ? 'Aktivna uloga Admin: omogućeno dodavanje, uređivanje, premještanje i brisanje zadataka.'
                : 'Aktivna uloga Member: omogućeno dodavanje, uređivanje i premještanje (brisanje je skriveno).'}
            </span>
          </div>
        </header>

        {activeView === 'board' ? (
          <>
            <FilterBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              priorityFilter={priorityFilter}
              onPriorityFilterChange={setPriorityFilter}
              onResetFilters={handleResetFilters}
              onOpenNewTask={handleOpenNewTask}
              filteredCount={filteredTasks.length}
              totalCount={tasks.length}
            />

            <div className="row g-4">
              {/* Kanban ploča */}
              <div className="col-12 col-xl-9">
                <KanbanBoard
                  tasks={filteredTasks}
                  statusFilter={statusFilter}
                  isAdmin={isAdmin}
                  onAdvanceStatus={handleAdvanceStatus}
                  onEditTask={handleEditTask}
                  onDeleteTask={handleDeleteTask}
                />
              </div>

              {/* Bočni panel: Activity Log */}
              <div className="col-12 col-xl-3">
                <ActivityLog
                  logs={logs}
                  mode="sidebar"
                  onOpenFullTable={() => setActiveView('logs')}
                />
              </div>
            </div>
          </>
        ) : (
          <div>
            <div className="mb-3">
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm"
                onClick={() => setActiveView('board')}
              >
                <i className="bi bi-arrow-left me-1"></i>
                Povratak na Kanban ploču
              </button>
            </div>
            <ActivityLog logs={logs} mode="table" />
          </div>
        )}
      </main>

      <footer className="bg-white border-top py-3 text-center text-muted small mt-auto">
        &copy; 2026 TaskFlow — Sustav za upravljanje projektima (KV2 React + Bootstrap 5).
      </footer>

      <TaskModal
        isOpen={isModalOpen}
        editingTask={editingTask}
        isAdmin={isAdmin}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTask(null);
        }}
        onSave={handleSaveTask}
        onDelete={handleDeleteTask}
      />
    </div>
  );
}

export default App;