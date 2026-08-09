const DB_NAME = 'trainr'
const DB_VERSION = 1
const ACTIVITY_STORE = 'activities'

export function openTrainrDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onerror = () => {
      reject(request.error)
    }

    request.onsuccess = () => {
      resolve(request.result)
    }

    request.onupgradeneeded = () => {
      const db = request.result

      if (!db.objectStoreNames.contains(ACTIVITY_STORE)) {
        db.createObjectStore(ACTIVITY_STORE, {
          keyPath: 'summary.id',
        })
      }
    }
  })
}

import type { StoredActivity } from '../features/activities/activityLibrary';

export async function saveActivity(
  activity: StoredActivity,
): Promise<void> {
  const db = await openTrainrDb()

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      ACTIVITY_STORE,
      'readwrite',
    )

    const store = transaction.objectStore(
      ACTIVITY_STORE,
    )

    store.put(activity)

    transaction.oncomplete = () => {
      db.close()
      resolve()
    }

    transaction.onerror = () => {
      db.close()
      reject(transaction.error)
    }
  })
}

export async function getActivities(): Promise<StoredActivity[]> {
  const db = await openTrainrDb()

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      ACTIVITY_STORE,
      'readonly',
    )

    const store = transaction.objectStore(
      ACTIVITY_STORE,
    )

    const request = store.getAll()

    request.onsuccess = () => {
      db.close()
      resolve(request.result as StoredActivity[])
    }

    request.onerror = () => {
      db.close()
      reject(request.error)
    }
  })
}

export async function deleteActivity(
  id: string,
): Promise<void> {
  const db = await openTrainrDb()

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      ACTIVITY_STORE,
      'readwrite',
    )

    const store = transaction.objectStore(
      ACTIVITY_STORE,
    )

    store.delete(id)

    transaction.oncomplete = () => {
      db.close()
      resolve()
    }

    transaction.onerror = () => {
      db.close()
      reject(transaction.error)
    }
  })
}
