import { useMemo } from 'react'

export function WeeklyInsights({ tasks, sessions, resources }) {
  const stats = useMemo(() => {
    const completedTasks = tasks.filter((task) => task.status === 'Done').length
    const activeTasks = tasks.filter((task) => task.status !== 'Done').length
    const minutes = sessions.reduce((sum, session) => sum + Number(session.duration || 0), 0)
    const focusRatio = minutes ? Math.min(100, Math.round((completedTasks * 40 + minutes) / 6)) : 18

    return {
      completedTasks,
      activeTasks,
      minutes,
      resourceCount: resources.length,
      focusRatio,
    }
  }, [tasks, sessions, resources])

  return (
    <section className="feature-card insights-card">
      <div className="section-head">
        <div>
          <p className="eyebrow">Insights</p>
          <h2>Weekly learning pulse</h2>
        </div>
      </div>

      <div className="insight-bars">
        <div>
          <span>Execution</span>
          <div className="bar-track">
            <div className="bar-fill warm" style={{ width: `${stats.focusRatio}%` }} />
          </div>
        </div>
        <div>
          <span>Study consistency</span>
          <div className="bar-track">
            <div className="bar-fill cool" style={{ width: `${Math.min(100, stats.minutes)}%` }} />
          </div>
        </div>
      </div>

      <ul className="metric-list">
        <li>{stats.completedTasks} assignments completed</li>
        <li>{stats.activeTasks} active assignments in the pipeline</li>
        <li>{stats.minutes} minutes logged across study sessions</li>
        <li>{stats.resourceCount} resources saved for revision</li>
      </ul>
    </section>
  )
}
