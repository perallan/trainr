import { formatDateTime, formatDistance, formatDuration } from '../lib/format';
import { useActivityStore } from '../stores/activityStore';

export function ActivityLibrary() {
  const activities = useActivityStore(
    (state) => state.activities,
  )

  const selectedActivityId = useActivityStore(
    (state) => state.selectedActivityId,
  )

  const selectActivity = useActivityStore(
    (state) => state.selectActivity,
  )

  const removeActivity = useActivityStore(
    (state) => state.removeActivity,
  )

  if (activities.length === 0) {
    return (
      <section className="activity-library">
        <div className="activity-library__header">
          <h2>Activities</h2>
          <p>No saved activities yet.</p>
        </div>
      </section>
    )
  }

  return (
    <section className="activity-library">
      <div className="activity-library__header">
        <div>
          <h2>Activities</h2>
          <p>{activities.length} saved activities</p>
        </div>
      </div>

      <div className="activity-library__list">
        {activities.map((activity) => {
          const summary = activity.summary

          return (
            <div
              className={
                selectedActivityId === summary.id
                  ? 'activity-library__item active'
                  : 'activity-library__item'
              }
              key={summary.id}
            >
              <button
                type="button"
                className="activity-library__open"
                onClick={() => {
                  selectActivity(summary.id)
                }}
              >
                <div className="activity-library__main">
                  <strong>{summary.name}</strong>
                  <span>
                    {formatDateTime(summary.startTime)}
                  </span>
                </div>

                <div className="activity-library__metrics">
                  <span>{formatDistance(summary.distance)}</span>
                  <span>{formatDuration(summary.duration)}</span>
                </div>
              </button>

              <button
                type="button"
                className="activity-library__delete"
                onClick={() => {
                  void removeActivity(summary.id)
                }}
                aria-label={`Delete ${summary.name}`}
              >
                Delete
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}
