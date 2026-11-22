import { useEffect, useState } from 'react';
import { TEAM_MEMBERS } from '../data/mockData';

const EMPTY_FORM = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  assignee: TEAM_MEMBERS[0],
  deadline: new Date().toISOString().split('T')[0],
};

function TaskModal({ isOpen, editingTask, isAdmin, onClose, onSave, onDelete }) {
  const [formData, setFormData] = useState(EMPTY_FORM);

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title,
        description: editingTask.description,
        status: editingTask.status,
        priority: editingTask.priority,
        assignee: editingTask.assignee,
        deadline: editingTask.deadline,
      });
    } else {
      setFormData(EMPTY_FORM);
    }
  }, [editingTask, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) return;

    onSave({
      ...formData,
      title: formData.title.trim(),
      description: formData.description.trim(),
    });
  };

  return (
    <div
      className="modal fade show d-block tf-modal-backdrop"
      tabIndex="-1"
      role="dialog"
      aria-modal="true"
      aria-labelledby="taskModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content border-0 shadow-lg">
          <div className="modal-header bg-dark text-white">
            <h2 id="taskModalTitle" className="modal-title h5 mb-0">
              <i
                className={`bi ${
                  editingTask ? 'bi-pencil-square' : 'bi-plus-circle-fill'
                } me-2`}
              ></i>
              {editingTask
                ? `Uređivanje zadatka #${editingTask.id}`
                : 'Dodavanje novog zadatka'}
            </h2>
            <button
              type="button"
              className="btn-close btn-close-white"
              aria-label="Zatvori"
              onClick={onClose}
            ></button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body p-4">
              <div className="mb-3">
                <label htmlFor="modal-task-title" className="form-label fw-semibold">
                  Naziv zadatka
                </label>
                <input
                  type="text"
                  id="modal-task-title"
                  name="title"
                  className="form-control"
                  placeholder="npr. Izrada REST API krajnje točke za komentare"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="modal-task-desc" className="form-label fw-semibold">
                  Tehnički opis i kriteriji prihvaćanja
                </label>
                <textarea
                  id="modal-task-desc"
                  name="description"
                  rows="3"
                  className="form-control"
                  placeholder="Detaljno opišite što je potrebno implementirati i testirati..."
                  value={formData.description}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <div className="row g-3">
                <div className="col-12 col-sm-6">
                  <label htmlFor="modal-task-status" className="form-label fw-semibold">
                    Stupac na Kanban ploči
                  </label>
                  <select
                    id="modal-task-status"
                    name="status"
                    className="form-select"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="todo">To Do (Za napraviti)</option>
                    <option value="in_progress">In Progress (U tijeku)</option>
                    <option value="done">Done (Završeno)</option>
                  </select>
                </div>

                <div className="col-12 col-sm-6">
                  <label
                    htmlFor="modal-task-priority"
                    className="form-label fw-semibold"
                  >
                    Razina prioriteta
                  </label>
                  <select
                    id="modal-task-priority"
                    name="priority"
                    className="form-select"
                    value={formData.priority}
                    onChange={handleChange}
                  >
                    <option value="high">Visok prioritet</option>
                    <option value="medium">Srednji prioritet</option>
                    <option value="low">Nizak prioritet</option>
                  </select>
                </div>

                <div className="col-12 col-sm-6">
                  <label
                    htmlFor="modal-task-assignee"
                    className="form-label fw-semibold"
                  >
                    Odgovorni član tima
                  </label>
                  <select
                    id="modal-task-assignee"
                    name="assignee"
                    className="form-select"
                    value={formData.assignee}
                    onChange={handleChange}
                  >
                    {TEAM_MEMBERS.map((member) => (
                      <option key={member} value={member}>
                        {member}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-12 col-sm-6">
                  <label
                    htmlFor="modal-task-deadline"
                    className="form-label fw-semibold"
                  >
                    Rok izvršenja
                  </label>
                  <input
                    type="date"
                    id="modal-task-deadline"
                    name="deadline"
                    className="form-control"
                    value={formData.deadline}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="modal-footer bg-light d-flex justify-content-between">
              <div>
                {editingTask && isAdmin && (
                  <button
                    type="button"
                    className="btn btn-outline-danger"
                    onClick={() => onDelete(editingTask.id)}
                  >
                    <i className="bi bi-trash3 me-1"></i>
                    Obriši zadatak
                  </button>
                )}
              </div>

              <div className="d-flex gap-2">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={onClose}
                >
                  Odustani
                </button>
                <button type="submit" className="btn btn-tf-primary fw-semibold">
                  <i className="bi bi-check2-circle me-1"></i>
                  {editingTask ? 'Spremi promjene' : 'Kreiraj zadatak'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default TaskModal;