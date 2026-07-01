import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import LoadingSpinner from './components/ui/LoadingSpinner';

// Pages are code-split with React.lazy so each route only loads the JS it
// needs; LoadingSpinner (via Suspense) covers the brief gap between clicks.
const Home = lazy(() => import('./pages/Home/Home'));
const About = lazy(() => import('./pages/About/About'));
const Leadership = lazy(() => import('./pages/Leadership/Leadership'));
const Announcements = lazy(() => import('./pages/Announcements/Announcements'));
const Events = lazy(() => import('./pages/Events/Events'));
const CommunityService = lazy(() => import('./pages/CommunityService/CommunityService'));
const Resources = lazy(() => import('./pages/Resources/Resources'));
const CyberPatriot = lazy(() => import('./pages/CyberPatriot/CyberPatriot'));
const Gallery = lazy(() => import('./pages/Gallery/Gallery'));
const Join = lazy(() => import('./pages/Join/Join'));
const Contact = lazy(() => import('./pages/Contact/Contact'));
const S5Dashboard = lazy(() => import('./pages/staff/S5Dashboard'));
const NotFound = lazy(() => import('./pages/NotFound/NotFound'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingSpinner fullPage label="Loading page..." />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="leadership" element={<Leadership />} />
            <Route path="announcements" element={<Announcements />} />
            <Route path="events" element={<Events />} />
            <Route path="community-service" element={<CommunityService />} />
            <Route path="resources" element={<Resources />} />
            <Route path="cyberpatriot" element={<CyberPatriot />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="join" element={<Join />} />
            <Route path="contact" element={<Contact />} />
            <Route path="staff" element={<S5Dashboard />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
