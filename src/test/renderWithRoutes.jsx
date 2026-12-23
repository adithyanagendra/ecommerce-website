import { render } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import AppProviders from '../context/AppProviders';

function LocationDisplay() {
  const { pathname, search } = useLocation();
  return <p data-testid="location">{`${pathname}${search}`}</p>;
}

export function renderWithRoutes(routes, { route = '/' } = {}) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <AppProviders>
        <Routes>
          {routes}
          <Route path="*" element={<LocationDisplay />} />
        </Routes>
      </AppProviders>
    </MemoryRouter>,
  );
}
