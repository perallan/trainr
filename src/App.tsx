import { NavLink, Route, Routes } from 'react-router-dom';
import { ActivityPage } from './pages/ActivityPage';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  return (
    <>
      <header className="app-header">
        <div className="app-header__inner">
          <NavLink className="app-brand" to="/">
            Trainr
          </NavLink>

          <nav className="app-nav">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? 'active' : undefined
              }
            >
              Activity
            </NavLink>

            <NavLink
              to="/settings"
              className={({ isActive }) =>
                isActive ? 'active' : undefined
              }
            >
              Settings
            </NavLink>
          </nav>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<ActivityPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </>
  )
}
