'use client'

import { motion as m } from 'framer-motion'
import { isValidImageUrl } from '@/lib/isValidImageUrl'
import { memo } from 'react'
import { truncateText } from '@/lib/truncateText'
import './ProjectListItem.scss'
import remarkGfm from 'remark-gfm'
import ReactMarkdown from 'react-markdown'

function ProjectListItem({ project, openHandler, id }) {
  return (
    <m.li
      className={'ProjectListItem'}
      onClick={openHandler}
      whileHover={{
        x: -5,
        y: -5,
        transition: { duration: 0.5 }
      }}
      transition={{ duration: 0.5, delay: id / 10 }}
    >
      <div className={'ProjectListItem__ImageContainer'}>
        <img
          alt={project.title || ''}
          src={isValidImageUrl(project?.image) ? project.image : '/assets/img/dash-electrum-icon.png'}
          width={220}
          height={220}
        />
      </div>
      <div className={'ProjectListItem__ContentContainer'}>
        <p className={'ProjectListItem__Title'}>{project.name}</p>
        <div className={'ProjectListItem__Description'}>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{truncateText(project.description, 75)}</ReactMarkdown>
        </div>
      </div>
    </m.li>
  )
}

export default memo(ProjectListItem)
