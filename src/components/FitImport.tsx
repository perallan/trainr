import { useState } from 'react';
import {
  parseFit,
  type ParsedActivity,
} from '../features/import/fitParser';
import { ActivitySummary } from './ActivitySummary';

export function FitImport() {
  const [file, setFile] = useState<File | null>(null)
  const [activity, setActivity] = useState<ParsedActivity | null>(null)

  async function handleFile(file: File) {
    setFile(file)

    const buffer = await file.arrayBuffer()
    const parsedActivity = await parseFit(buffer)

    setActivity(parsedActivity)
  }

  return (
    <main>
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

      {file && (
        <p>
          {file.name} — {(file.size / 1024 / 1024).toFixed(2)} MB
        </p>
      )}

      {activity && (
        <ActivitySummary activity={activity} />
      )}
    </main>
  )
}
