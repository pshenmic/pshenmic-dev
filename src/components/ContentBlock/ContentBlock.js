import { motion as m, AnimatePresence } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router'
import ServicesList from '../Services/ServicesList'
import ProjectsList from '../Projects/ProjectsList'
import Team from '../Team'
import './ContentBlock.scss'

function ContentBlock () {
  const location = useLocation()
  return (
    <div className={'Content'}>
      <div className={'Content__ContentBlock'} key={'updates'}>
        <AnimatePresence mode={'wait'}>
          <Routes location={location} key={location.pathname}>
            {/*<Route index key={'updatesRoute'} path={'/'}*/}
            {/*  element={*/}
            {/*    <m.div key={'updates'}>*/}
            {/*      <Updates/>*/}
            {/*    </m.div>*/}
            {/*  }*/}
            {/*/>*/}
            <Route key={'servicesRoute'} path={'/services'}
              element={
                <m.div key={'services'}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <ServicesList/>
                </m.div>
              }
            />
            <Route key={'projectsRoute'} path={'/projects'}
              element={
                <m.div key={'projects'}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <ProjectsList/>
                </m.div>
              }
            />
            <Route key={'teamRoute'} path={'/'}
              element={
                <m.div key={'team'}>
                  <Team/>
                </m.div>
              }
            />
          </Routes>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default ContentBlock
