import { useMemo, useState } from 'react'
import { AppShell } from '../components/layout/AppShell.jsx'
import { StatCard } from '../components/common/StatCard.jsx'
import { TaskBoard } from '../components/dashboard/TaskBoard.jsx'
import { SessionPlanner } from '../components/dashboard/SessionPlanner.jsx'
import { ResourceVault } from '../components/dashboard/ResourceVault.jsx'
import { WeeklyInsights } from '../components/dashboard/WeeklyInsights.jsx'
import { useAppData } from '../hooks/useAppData.js'

function DashboardPage() {
  const { tasks, sessions, resources, addItem, updateItem, removeItem, isLoadingData, error } = useAppData()
  const [activeView, setActiveView] = useState('overview')
  const isOverview = activeView === 'overview'

  const stats = useMemo(
    () => ({
      dueSoon: tasks.filter((task) => task.status !== 'Done').length,
      sessions: sessions.length,
      resources: resources.length,
      completed: tasks.filter((task) => task.status === 'Done').length,
    }),
    [tasks, sessions, resources],
  )

  const content = (
    <>
      <section className="stats-grid">
        <StatCard label="Open assignments" value={stats.dueSoon} helper="Need planning attention" />
        <StatCard label="Completed" value={stats.completed} tone="good" helper="Delivered this cycle" />
        <StatCard label="Study sessions" value={stats.sessions} tone="cool" helper="Logged in the workspace" />
        <StatCard label="Saved resources" value={stats.resources} tone="neutral" helper="For fast revision" />
      </section>

      {error ? <p className="error-banner">{error}</p> : null}

      {isOverview ? (
        <section className="overview-grid">
          <div className="overview-column compact-stack">
            <TaskBoard
              tasks={tasks}
              addTask={(payload) => addItem('tasks', payload)}
              updateTask={(id, payload) => updateItem('tasks', id, payload)}
              deleteTask={(id) => removeItem('tasks', id)}
            />

            <ResourceVault
              resources={resources}
              addResource={(payload) => addItem('resources', payload)}
              deleteResource={(id) => removeItem('resources', id)}
            />
          </div>

          <div className="overview-column">
            <SessionPlanner
              sessions={sessions}
              addSession={(payload) => addItem('sessions', payload)}
              deleteSession={(id) => removeItem('sessions', id)}
            />

            <WeeklyInsights tasks={tasks} sessions={sessions} resources={resources} />
          </div>
        </section>
      ) : (
        <section className="dashboard-grid single-column">
          {activeView === 'tasks' && (
            <TaskBoard
              tasks={tasks}
              addTask={(payload) => addItem('tasks', payload)}
              updateTask={(id, payload) => updateItem('tasks', id, payload)}
              deleteTask={(id) => removeItem('tasks', id)}
            />
          )}

          {activeView === 'sessions' && (
            <SessionPlanner
              sessions={sessions}
              addSession={(payload) => addItem('sessions', payload)}
              deleteSession={(id) => removeItem('sessions', id)}
            />
          )}

          {activeView === 'resources' && (
            <ResourceVault
              resources={resources}
              addResource={(payload) => addItem('resources', payload)}
              deleteResource={(id) => removeItem('resources', id)}
            />
          )}
        </section>
      )}
    </>
  )

  return (
    <AppShell activeView={activeView} setActiveView={setActiveView}>
      {isLoadingData ? <p className="loading-inline">Loading workspace data...</p> : content}
    </AppShell>
  )
}

export default DashboardPage
