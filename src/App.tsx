import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { SiteShell } from '@/components/SiteShell'
import { GamesPage } from '@/pages/GamesPage'
import { AboutPage } from '@/pages/AboutPage'
import { OtherPage } from '@/pages/OtherPage'
import { ResumePage } from '@/pages/ResumePage'
import { ProjectPage } from '@/pages/ProjectPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

/**
 * Four pages, plus one per game (/games/:id) and per software project
 * (/other/:id). Games is the index route: there is no separate home page.
 *
 * The old paths from the previous version of the site redirect to where their
 * content lives now, so links already out in the world keep working. The hosts
 * also redirect them server-side (vercel.json, netlify.toml); these cover
 * client-side navigation and local dev.
 */
export default function App() {
  return (
    <BrowserRouter>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-3 focus:text-bg"
      >
        Skip to content
      </a>

      <Routes>
        <Route element={<SiteShell />}>
          <Route index element={<GamesPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="other" element={<OtherPage />} />
          <Route path="resume" element={<ResumePage />} />
          <Route path="games/:id" element={<ProjectPage kind="games" />} />
          <Route path="other/:id" element={<ProjectPage kind="other" />} />

          <Route path="games" element={<Navigate to="/" replace />} />
          <Route path="projects" element={<Navigate to="/other" replace />} />
          <Route path="experience" element={<Navigate to="/about" replace />} />
          <Route path="contact" element={<Navigate to="/about" replace />} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
