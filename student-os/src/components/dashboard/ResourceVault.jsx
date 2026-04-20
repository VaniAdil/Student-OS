import { useState } from 'react'

const initialResource = {
  title: '',
  type: 'Reference',
  link: '',
  summary: '',
}

export function ResourceVault({ resources, addResource, deleteResource }) {
  const [draft, setDraft] = useState(initialResource)

  const submit = async (event) => {
    event.preventDefault()
    if (!draft.title || !draft.summary) return
    await addResource(draft)
    setDraft(initialResource)
  }

  return (
    <section className="feature-card">
      <div className="section-head">
        <div>
          <p className="eyebrow">Resources</p>
          <h2>Knowledge vault</h2>
        </div>
      </div>

      <form className="resource-form" onSubmit={submit}>
        <div className="split-inputs">
          <input
            placeholder="Resource title"
            value={draft.title}
            onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))}
          />
          <select
            value={draft.type}
            onChange={(event) => setDraft((current) => ({ ...current, type: event.target.value }))}
          >
            <option>Reference</option>
            <option>Notes</option>
            <option>Video</option>
            <option>Tool</option>
          </select>
        </div>
        <input
          placeholder="Optional link"
          value={draft.link}
          onChange={(event) => setDraft((current) => ({ ...current, link: event.target.value }))}
        />
        <textarea
          placeholder="Why this resource matters"
          value={draft.summary}
          onChange={(event) => setDraft((current) => ({ ...current, summary: event.target.value }))}
        />
        <button type="submit">Save resource</button>
      </form>

      <div className="resource-grid">
        {resources.map((resource) => (
          <article key={resource.id} className="resource-card">
            <div className="list-card-row">
              <span className="badge neutral">{resource.type}</span>
              <button type="button" className="ghost-button" onClick={() => deleteResource(resource.id)}>
                Delete
              </button>
            </div>
            <h3>{resource.title}</h3>
            <p>{resource.summary}</p>
            {resource.link ? (
              <a href={resource.link} target="_blank" rel="noreferrer">
                Open resource
              </a>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  )
}
