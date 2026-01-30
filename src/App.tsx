import { FluentProvider, webLightTheme } from '@fluentui/react-components';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { JobListPage } from './pages/JobListPage';
import { JobDetailPage } from './pages/JobDetailPage';

function App() {
  return (
    <FluentProvider theme={webLightTheme}>
      <BrowserRouter basename="/ppac-bulk-delete-error-prototype">
        <Routes>
          <Route
            path="/"
            element={
              <AppShell title="Completed Bulk Deletion System Jobs">
                <JobListPage />
              </AppShell>
            }
          />
          <Route
            path="/job/:jobId"
            element={
              <AppShell
                title="New Bulk Delete Operation"
                subtitle="New Bulk Delete Operation : New Bulk Record"
                showBackButton
              >
                <JobDetailPage />
              </AppShell>
            }
          />
        </Routes>
      </BrowserRouter>
    </FluentProvider>
  );
}

export default App;
