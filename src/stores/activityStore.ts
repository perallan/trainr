import { create } from 'zustand';

import type { StoredActivity } from '../features/activities/activityLibrary';
import { createActivitySourceKey } from '../features/activities/activityLibrary';
import {
  deleteActivity,
  getActivities,
  saveActivity,
} from '../lib/db';

type ActivityStore = {
  activities: StoredActivity[]
  selectedActivityId: string | null
  isLoading: boolean
  error: string | null

  loadActivities: () => Promise<void>
  addActivity: (activity: StoredActivity) => Promise<'added' | 'duplicate'>
  removeActivity: (id: string) => Promise<void>
  selectActivity: (id: string | null) => void
  getSelectedActivity: () => StoredActivity | undefined
}

export const useActivityStore = create<ActivityStore>((set, get) => ({
  activities: [],
  selectedActivityId: null,
  isLoading: false,
  error: null,

  loadActivities: async () => {
    set({
      isLoading: true,
      error: null,
    })

    try {
      const activities = await getActivities()

      set({
        activities,
        isLoading: false,
      })
    } catch (error) {
      set({
        isLoading: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to load activities',
      })
    }
  },

  addActivity: async (activity) => {
    const exists = get().activities.some((item) => {
      const existingSourceKey =
        item.summary.sourceKey ??
        createActivitySourceKey(item.activity)

      return existingSourceKey === activity.summary.sourceKey
    })

    if (exists) {
      return 'duplicate'
    }

    set({
      isLoading: true,
      error: null,
    })

    try {
      await saveActivity(activity)

      set((state) => ({
        activities: [
          ...state.activities,
          activity,
        ],
        selectedActivityId: activity.summary.id,
        isLoading: false,
      }))

      return 'added'
    } catch (error) {
      set({
        isLoading: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to save activity',
      })

      throw error
    }
  },

  removeActivity: async (id) => {
    set({
      isLoading: true,
      error: null,
    })

    try {
      await deleteActivity(id)

      set((state) => ({
        activities: state.activities.filter(
          (activity) =>
            activity.summary.id !== id,
        ),
        selectedActivityId:
          state.selectedActivityId === id
            ? null
            : state.selectedActivityId,
        isLoading: false,
      }))
    } catch (error) {
      set({
        isLoading: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to delete activity',
      })
    }
  },

  selectActivity: (id) => {
    set({
      selectedActivityId: id,
    })
  },

  getSelectedActivity: () => {
    const {
      activities,
      selectedActivityId,
    } = get()

    if (selectedActivityId === null) {
      return undefined
    }

    return activities.find(
      (activity) =>
        activity.summary.id ===
        selectedActivityId,
    )
  },
}))
