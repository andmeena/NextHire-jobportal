/** Placeholder cards shown while the first batch of jobs "loads". */
export function SkeletonList({ count = 4 }: { count?: number }) {
  return (
    <div className="job-grid" aria-busy="true" aria-label="Loading jobs">
      {Array.from({ length: count }).map((_, index) => (
        <div className="skeleton" key={index}>
          <div className="sk-row">
            <div className="sk-avatar" />
            <div style={{ flex: 1, display: 'grid', gap: '0.5rem' }}>
              <div className="sk-line" style={{ width: '58%' }} />
              <div className="sk-line" style={{ width: '34%', height: 10 }} />
            </div>
          </div>
          <div className="sk-line" style={{ width: '82%', height: 10 }} />
          <div className="sk-line" style={{ width: '46%', height: 10 }} />
        </div>
      ))}
    </div>
  );
}
