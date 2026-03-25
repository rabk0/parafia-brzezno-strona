import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

import AppLayout from './ui/AppLayout';
import LandingPage from './pages/landing/LandingPage';
import Nabozenstwa from './pages/ogloszenia/Nabozenstwa';
import OgloszeniaParafialne from './pages/ogloszenia/OgloszeniaParafialne';
import Patronka from './pages/czytelnia/Patronka';
import Duszpasterze from './pages/czytelnia/Duszpasterze';
import KosciolParafialny from './pages/czytelnia/KosciolParafialny';
import Kontakt from './pages/misc/Kontakt';
import ScrollToTop from './utils/ScrollToTop';
import ArtykulDetails from './components/ArtykulDetails';
import Aktualnosci from './pages/ogloszenia/Aktualnosci';
import PageNotFound from './pages/misc/PageNotFound';
import Intencje from './pages/ogloszenia/Intencje';

const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    element: (
      <ScrollToTop>
        <AppLayout />
      </ScrollToTop>
    ),
    children: [
      { path: '/', element: <LandingPage /> },
      { path: '/nabozenstwa', element: <Nabozenstwa /> },
      { path: '/intencje', element: <Intencje /> },
      { path: '/ogloszenia-parafialne', element: <OgloszeniaParafialne /> },
      { path: '/patronka', element: <Patronka /> },
      { path: '/duszpasterze', element: <Duszpasterze /> },
      { path: '/kosciol-parafialny', element: <KosciolParafialny /> },
      { path: '/kontakt', element: <Kontakt /> },
      { path: '/artykul/:id', element: <ArtykulDetails /> },
      { path: '/aktualnosci', element: <Aktualnosci /> },
      { path: '/*', element: <PageNotFound /> },
    ],
  },
]);

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ReactQueryDevtools initialIsOpen={false} buttonPosition="bottom-left" />
    </QueryClientProvider>
  );
}

export default App;
