import { Link, Route, Routes } from 'react-router-dom';
import { FitImport } from './components/FitImport';

function Home() {
  return (
    <main>
      <h1>Trainr</h1>
      <Link to="/import">Import FIT file</Link>
    </main>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/import" element={<FitImport />} />
    </Routes>
  )
}
