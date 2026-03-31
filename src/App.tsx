/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import Home from './pages/Home'
import Articles from './pages/Articles'
import Projects from './pages/Projects'
import Photography from './pages/Photography'

export default function App() {
  return (
    <Router>
      <div className="bg-zinc-50 dark:bg-black min-h-screen">
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/articles" element={<Articles />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/photography" element={<Photography />} />
          </Routes>
        </Layout>
      </div>
    </Router>
  )
}
