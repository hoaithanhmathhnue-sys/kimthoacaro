import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ApiKeyModal from './components/ApiKeyModal';
import Dashboard from './pages/Dashboard';
import Game from './pages/Game';
import Admin from './pages/Admin';
import Settings from './pages/Settings';
import Author from './pages/Author';
import Login from './pages/Login';
import { useStore } from './store/useStore';

export default function App() {
  const { isAuthenticated } = useStore();

  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <BrowserRouter>
      <ApiKeyModal />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="game/:subjectId" element={<Game />} />
          <Route path="admin" element={<Admin />} />
          <Route path="settings" element={<Settings />} />
          <Route path="author" element={<Author />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
