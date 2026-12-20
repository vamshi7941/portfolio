import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './layout/Layout'

const Home = lazy(() => import('./pages/Home'))
const Projects = lazy(() => import('./pages/Projects'))
const Experience = lazy(() => import('./pages/Experience'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

function RouteMeta() {
  const location = useLocation()
  useEffect(() => {
    const titles: Record<string, string> = {'/': 'Vamshidhar Dawoor | Full-Stack Developer','/projects': 'Projects | Vamshidhar Dawoor','/experience': 'Experience | Vamshidhar Dawoor','/contact': 'Contact | Vamshidhar Dawoor'}
    document.title = titles[location.pathname] ?? 'Page Not Found | Vamshidhar Dawoor'
  }, [location.pathname])
  return null
}

export default function App() {
  return <BrowserRouter basename={import.meta.env.BASE_URL}><RouteMeta /><Suspense fallback={<div className="page-loader" role="status">Loading…</div>}><Routes><Route element={<Layout />}><Route index element={<Home />} /><Route path="projects" element={<Projects />} /><Route path="experience" element={<Experience />} /><Route path="contact" element={<Contact />} /><Route path="*" element={<NotFound />} /></Route></Routes></Suspense></BrowserRouter>
}
