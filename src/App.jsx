
    import React from 'react';
    import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
    import Layout from '@/components/Layout';
    import HomePage from '@/pages/HomePage';
    import CreateEventPage from '@/pages/CreateEventPage';
    import EventsListPage from '@/pages/EventsListPage';
    import EventDetailsPage from '@/pages/EventDetailsPage';
    import LoginPage from '@/pages/LoginPage';
    import RegisterPage from '@/pages/RegisterPage';
    import NotFoundPage from '@/pages/NotFoundPage';
    import { Toaster } from '@/components/ui/toaster';
    import { EventProvider } from '@/context/EventContext';
    import { AuthProvider } from '@/context/AuthContext';
    import ProtectedRoute from '@/components/ProtectedRoute';

    function App() {
      return (
        <AuthProvider>
          <EventProvider>
            <Router>
              <Layout>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route 
                    path="/create-event" 
                    element={
                      <ProtectedRoute>
                        <CreateEventPage />
                      </ProtectedRoute>
                    } 
                  />
                  <Route path="/events" element={<EventsListPage />} />
                  <Route 
                    path="/event/:id" 
                    element={
                        <EventDetailsPage />
                    } 
                  />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Layout>
              <Toaster />
            </Router>
          </EventProvider>
        </AuthProvider>
      );
    }

    export default App;
  