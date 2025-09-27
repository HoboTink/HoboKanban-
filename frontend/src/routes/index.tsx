import { Route, Routes } from 'react-router-dom';

import { BoardPage } from '@/pages/BoardPage';
import { HelpPage } from '@/pages/HelpPage';

export function AppRoutes(): JSX.Element {
  return (
    <Routes>
      <Route path="/" element={<BoardPage />} />
      <Route path="/boards/:boardId" element={<BoardPage />} />
      <Route path="/help" element={<HelpPage />} />
    </Routes>
  );
}
