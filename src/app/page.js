'use client'

import './App.scss'
import Menu from '../components/Menu'
import CommandLine from '../components/CommandLine/CommandLine'
import ContentBlock from '@/components/ContentBlock/ContentBlock'
import dynamic from 'next/dynamic'
import { useLocation } from 'react-router'
import { motion as m } from 'framer-motion'

const Router = dynamic(() => import('react-router').then(mod => mod.BrowserRouter), { ssr: false })

const categories = ['team', 'services', 'projects']
const defaultContent = 'team'

function AppContent() {
  const { pathname } = useLocation()
  const category = pathname.split('/')[1]
  const content = categories.includes(category) ? category : defaultContent

  return (
    <main className={'App'}>
      <m.div className={'App__CommonWrapper'}>
        <div className={'App__Sidebar'}>
          <Menu activeItem={content} />
          <CommandLine category={content} />
        </div>
        <ContentBlock />
      </m.div>
    </main>
  )
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}
