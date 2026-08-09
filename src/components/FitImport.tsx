import { useState } from 'react';
import { createStoredActivity } from '../features/activities/activityLibrary';
import { parseFit } from '../features/import/fitParser';
import { useActivityStore } from '../stores/activityStore';

export function FitImport() {
  const [file, setFile] = useState<File | null>(null)
  const { addActivity } = useActivityStore()
  const [message, setMessage] = useState<string | null>(null)

  async function handleFile(file: File) {
    setFile(file)

    const buffer = await file.arrayBuffer()
    const parsedActivity = await parseFit(buffer)

    const storedActivity = createStoredActivity(
      parsedActivity,
      file.name,
    )

    const result = await addActivity(storedActivity)

    if (result === 'duplicate') {
      setMessage('This activity has already been imported.')
      return
    }

    setMessage(null)
  }

  return (
    <section className="fit-import">
      <h1>Import activity</h1>

      <input
        type="file"
        accept=".fit"
        onChange={(event) => {
          const selectedFile = event.target.files?.[0]

          if (selectedFile) {
            void handleFile(selectedFile)
          }
        }}
      />

      {message && (
        <p className="import-message import-message--error">
          {message}
        </p>
      )}

      {file && (
        <p>
          {file.name} — {(file.size / 1024 / 1024).toFixed(2)} MB
        </p>
      )}

    </section>
  )
}
