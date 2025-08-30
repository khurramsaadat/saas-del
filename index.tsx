import React from 'react';
import ReactDOM from 'react-dom/client';
import { createHashRouter, RouterProvider } from 'react-router-dom';
import App from './App';
import HomePage from './pages/HomePage';
import PlaceholderPage from './pages/PlaceholderPage';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const router = createHashRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      // Auth
      { path: 'login', element: <PlaceholderPage title="Log In" /> },
      { path: 'signup', element: <PlaceholderPage title="Sign Up" /> },
      { path: 'contact', element: <PlaceholderPage title="Contact Us" /> },
      // Solutions
      { path: 'solutions/marketing', element: <PlaceholderPage title="Marketing Solutions" /> },
      { path: 'solutions/analytics', element: <PlaceholderPage title="Analytics Solutions" /> },
      { path: 'solutions/commerce', element: <PlaceholderPage title="Commerce Solutions" /> },
      { path: 'solutions/insights', element: <PlaceholderPage title="Insights Solutions" /> },
      // Support
      { path: 'support/pricing', element: <PlaceholderPage title="Pricing" /> },
      { path: 'support/documentation', element: <PlaceholderPage title="Documentation" /> },
      { path: 'support/guides', element: <PlaceholderPage title="Guides" /> },
      { path: 'support/api-status', element: <PlaceholderPage title="API Status" /> },
      // Company
      { path: 'company/about', element: <PlaceholderPage title="About Us" /> },
      { path: 'company/blog', element: <PlaceholderPage title="Blog" /> },
      { path: 'company/jobs', element: <PlaceholderPage title="Jobs" /> },
      { path: 'company/press', element: <PlaceholderPage title="Press" /> },
      // Legal
      { path: 'legal/claim', element: <PlaceholderPage title="Claim" /> },
      { path: 'legal/privacy', element: <PlaceholderPage title="Privacy Policy" /> },
      { path: 'legal/terms', element: <PlaceholderPage title="Terms of Service" /> },
    ],
  },
]);

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);