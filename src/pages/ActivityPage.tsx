import { useEffect } from 'react';
import { ActivityLibrary } from '../components/ActivityLibrary';
import { ActivitySummary } from '../components/ActivitySummary';
import { FitImport } from '../components/FitImport';
import { useActivityStore } from '../stores/activityStore';

export function ActivityPage() {
  const loadActivities = useActivityStore(
    (state) => state.loadActivities,
  )

  const selectedActivity = useActivityStore(
    (state) =>
      state.activities.find(
        (activity) =>
          activity.summary.id === state.selectedActivityId,
      ),
  )

  useEffect(() => {
    void loadActivities()
  }, [loadActivities])

  return (
    <main>
      <ActivityLibrary />
      <FitImport />

      {selectedActivity && (
        <ActivitySummary
          activity={selectedActivity.activity}
        />
      )}
    </main>
  )
}
