export function LoadingScreen({ label = 'Loading...' }) {
  return (
    <div className="loading-screen">
      <div className="loading-card">
        <div className="spinner" />
        <p>{label}</p>
      </div>
    </div>
  )
}
