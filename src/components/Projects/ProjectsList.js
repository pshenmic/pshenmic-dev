'use client'

import { useState } from 'react'
import { motion as m, AnimatePresence } from 'framer-motion'
import ProjectListItem from './ProjectListItem'
import dynamic from 'next/dynamic'
import './ProjectsList.scss'

const Project = dynamic(() => import('./Project').then(mod => mod.default), { ssr: false });

const documents = [
  {
    id: 'platform-explorer',
    name: 'Platform Explorer',
    description: 'A comprehensive blockchain explorer for Dash Platform',
    url: 'https://platform-explorer.com/',
    image: '/assets/img/pe-screen-300x300.jpg',
  },
  {
    id: 'dash-platform-extension',
    name: 'Dash Platform Extension',
    description: 'A browser extension wallet for interacting with Dash Platform blockchain\n' +
      'The Dash Platform Extension is a powerful Web3 wallet specifically designed for the Dash Platform ecosystem. Whether you\'re a crypto enthusiast managing digital assets or a developer building the next generation of decentralized applications, this extension provides all the tools you need in one secure, user-friendly package.',
    url: 'https://chromewebstore.google.com/detail/dash-platform-extension/odmphbcnlldggfhcpdjgnlhbehoicdnf',
    image: '/assets/img/dash-platform-extension-300x300.jpg'
  },
  {
    id: 'dash-platform-sdk',
    name: 'Dash Platform Sdk',
    description: 'A lightweight Javascript Dash Platform SDK',
    url: 'https://github.com/pshenmic/dash-platform-sdk',
    image: '/assets/img/dash-300x300.jpg'
  },
  {
    id: 'dash-website',
    name: 'Dash Website',
    description: 'Dash.org website',
    url: 'https://github.com/pshenmic/dash-website',
    image: '/assets/img/dash-website-300x300.jpg'
  },
  {
    id: 'dashscan',
    name: 'Dash Scan',
    description: 'Dash Blockchain explorer',
    url: 'https://github.com/pshenmic/dashscan',
    image: '/assets/img/dashscan-300x300.jpg'
  },
  {
    id: 'dash-torrent-tracker',
    name: 'Dash Torrent Tracker',
    description: 'Decentralized Dash Torrent Tracker that stores magnet links on a Dash Platform blockchain',
    url: 'https://github.com/pshenmic/dash-torrent-tracker',
    image: '/assets/img/dash-torrent-tracker-300x300.jpg'
  },
  {
    id: 'dash-platform-wallet-desktop',
    name: 'Dash Platform Wallet Desktop',
    description: 'Desktop wallet application for Dash Platform',
    url: 'https://github.com/pshenmic/dash-platform-wallet-desktop',
    image: '/assets/img/dash-platform-wallet-desctop-300x300.jpg'
  },
  {
    id: 'dash-platform-wallet-mobile',
    name: 'Dash Platform Wallet Mobile',
    description: 'Mobile wallet application for Dash Platform',
    url: 'https://github.com/pshenmic/dash-platform-wallet-mobile',
    image: '/assets/img/dash-platform-wallet-mobile-300x300.jpg'
  }
];

export default function ProjectsList() {
  const [openedItem, setOpenedItem] = useState(null)

  const ListItems = documents?.map((project, id) =>
    <ProjectListItem
      key={project.id}
      id={id}
      project={project}
      hidden={openedItem !== null && openedItem !== id}
      openHandler={() => setOpenedItem(id)}
    />
  )

  return (
    <AnimatePresence mode={'wait'}>
      {openedItem !== null && (
        <m.div key={'project'}>
          <Project
            project={documents[openedItem]}
            closeHandler={() => setOpenedItem(null)}
          />
        </m.div>
      )}

      {openedItem === null && (
        <m.div key={'projectsList'} className={'ProjectsList'}>
          <div className={'ProjectsList__Header'}>
            <h2>Projects</h2>
          </div>
          <ul>
            {ListItems}
          </ul>
        </m.div>
      )}
    </AnimatePresence>
  )
}
