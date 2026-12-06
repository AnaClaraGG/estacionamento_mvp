import { BrowserRouter } from 'react-router-dom';
import { ParkingProvider } from './context/ParkingContext';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <ParkingProvider>
      <BrowserRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <AppRoutes />
      </BrowserRouter>
    </ParkingProvider>
  );
}
