// src/App.tsx
import { useRoutes } from 'react-router-dom';
import { appRoutes } from './routes/routes';

export default function App() {
  return useRoutes(appRoutes);
}
