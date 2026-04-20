import { useMemo, useRef, useState } from 'react'
import { EmptyState } from '../common/EmptyState.jsx'
import { Modal } from '../common/Modal.jsx'
import { formatDate } from '../../utils/date.js'

const initialTask = {
  title: '',
  course: '',
  deadline: '',
  status: 'Planned',
  priority: 'Medium',
  notes: '',
}

export function TaskBoard({ tasks, addTask, updateTask, deleteTask }) {
  const [isOpen, setIsOpen] = useState(false)
  const [draft, setDraft] = useState(initialTask)
  const titleRef = useRef(null)

  const grouped = useMemo(() => {
    return {
      urgent: tasks.filter((task) => task.priority === 'High'),
      inProgress: tasks.filter((task) => task.status === 'In Progress'),
      completed: tasks.filter((task) => task.status === 'Done'),
    }
  }, [tasks])

  const openModal = () => {
    setIsOpen(true)
    requestAnimationFrame(() => titleRef.current?.focus())
  }

  const closeModal = () => {
    setIsOpen(false)
    setDraft(initialTask)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!draft.title || !draft.course || !draft.deadline) return
    await addTask(draft)
    closeModal()
  }

  return (
    <section className="feature-card">
      <div className="section-head">
        <div>
          <p className="eyebrow">Assignments</p>
          <h2>Deadline board</h2>
        </div>
        <button type="button" onClick={openModal}>
          Add assignment
        </button>
      </div>

      <div className="mini-stats">
        <div>
          <strong>{grouped.urgent.length}</strong>
          <span>High priority</span>
        </div>
        <div>
          <strong>{grouped.inProgress.length}</strong>
          <span>In progress</span>
        </div>
        <div>
          <strong>{grouped.completed.length}</strong>
          <span>Completed</span>
        </div>
      </div>

      {tasks.length === 0 ? (
        <EmptyState
          title="No assignments yet"
          description="Create your first assignment to start tracking deadlines and progress."
        />
      ) : (
        <div className="stack-list">
          {tasks.map((task) => (
            <article key={task.id} className="list-card">
              <div className="list-card-row">
                <div>
                  <h3>{task.title}</h3>
                  <p>{task.course}</p>
                </div>
                <span className={`badge ${task.priority.toLowerCase()}`}>{task.priority}</span>
              </div>
              <p className="task-copy">{task.notes}</p>
              <div className="list-card-row subtle">
                <span>{formatDate(task.deadline)}</span>
                <div className="inline-actions">
                  <select
                    value={task.status}
                    onChange={(event) => updateTask(task.id, { ...task, status: event.target.value })}
                  >
                    <option>Planned</option>
                    <option>In Progress</option>
                    <option>Done</option>
                  </select>
                  <button type="button" className="ghost-button" onClick={() => deleteTask(task.id)}>
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {isOpen ? (
        <Modal title="New assignment" onClose={closeModal}>
          <form className="modal-form" onSubmit={handleSubmit}>
            <input
              ref={titleRef}
              placeholder="Assignment title"
              value={draft.title}
              onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))}
            />
            <input
              placeholder="Course"
              value={draft.course}
              onChange={(event) => setDraft((current) => ({ ...current, course: event.target.value }))}
            />
            <input
              type="date"
              value={draft.deadline}
              onChange={(event) => setDraft((current) => ({ ...current, deadline: event.target.value }))}
            />
            <div className="split-inputs">
              <select
                value={draft.priority}
                onChange={(event) => setDraft((current) => ({ ...current, priority: event.target.value }))}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
              <select
                value={draft.status}
                onChange={(event) => setDraft((current) => ({ ...current, status: event.target.value }))}
              >
                <option>Planned</option>
                <option>In Progress</option>
                <option>Done</option>
              </select>
            </div>
            <textarea
              placeholder="Notes or acceptance criteria"
              value={draft.notes}
              onChange={(event) => setDraft((current) => ({ ...current, notes: event.target.value }))}
            />
            <button type="submit">Create assignment</button>
          </form>
        </Modal>
      ) : null}
    </section>
  )
}
