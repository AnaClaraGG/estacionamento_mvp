import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from '../components/AppLayout';
import CadastroPage from '../pages/CadastroPage';
import DisponiveisPage from '../pages/DisponiveisPage';
import VagasPage from '../pages/VagasPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<CadastroPage />} />
        <Route path="vagas" element={<VagasPage />} />
        <Route path="disponiveis" element={<DisponiveisPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
