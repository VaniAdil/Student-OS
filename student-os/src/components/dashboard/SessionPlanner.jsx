import { useMemo, useState } from 'react'
import { dayLabel } from '../../utils/date.js'

const initialSession = {
  topic: '',
  duration: 25,
  energy: 'Focused',
  date: '',
}

export function SessionPlanner({ sessions, addSession, deleteSession }) {
  const [draft, setDraft] = useState(initialSession)

  const totalMinutes = useMemo(
    () => sessions.reduce((sum, session) => sum + Number(session.duration || 0), 0),
    [sessions],
  )

  const submit = async (event) => {
    event.preventDefault()
    if (!draft.topic || !draft.date) return
    await addSession({ ...draft, duration: Number(draft.duration) })
    setDraft(initialSession)
  }

  return (
    <section className="feature-card">
      <div className="section-head">
        <div>
          <p className="eyebrow">Study Sessions</p>
          <h2>Momentum log</h2>
        </div>
        <div className="metric-pill">{totalMinutes} min logged</div>
      </div>

      <form className="inline-form" onSubmit={submit}>
        <input
          placeholder="Topic"
          value={draft.topic}
          onChange={(event) => setDraft((current) => ({ ...current, topic: event.target.value }))}
        />
        <input
          type="number"
          min="15"
          step="5"
          placeholder="Minutes"
          value={draft.duration}
          onChange={(event) => setDraft((current) => ({ ...current, duration: event.target.value }))}
        />
        <input
          type="date"
          value={draft.date}
          onChange={(event) => setDraft((current) => ({ ...current, date: event.target.value }))}
        />
        <select
          value={draft.energy}
          onChange={(event) => setDraft((current) => ({ ...current, energy: event.target.value }))}
        >
          <option>Focused</option>
          <option>Steady</option>
          <option>Tired</option>
        </select>
        <button type="submit">Log session</button>
      </form>

      <div className="stack-list compact">
        {sessions.map((session) => (
          <article key={session.id} className="list-card compact">
            <div>
              <h3>{session.topic}</h3>
              <p>
                {dayLabel(session.date)} · {session.duration} min · {session.energy}
              </p>
            </div>
            <button type="button" className="ghost-button" onClick={() => deleteSession(session.id)}>
              Remove
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
