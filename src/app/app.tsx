import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CatalogPage } from '@/features/catalog/catalog-page';
import { ToolPage } from '@/features/catalog/tool-page';
import { Layout } from './layout';
import { NotFoundPage } from './not-found-page';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<CatalogPage />} />
          <Route path="tools/:slug" element={<ToolPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
