'use client'

import { isValidImageUrl } from '@/lib/isValidImageUrl'
import { motion as m } from 'framer-motion'
import remarkGfm from 'remark-gfm';
import ReactMarkdown from 'react-markdown'
import './Project.scss'
import Link from "next/link";

function Project({ project, closeHandler }) {
  return (
    <m.div
      className={'Project'}
      initial={{ scale: 1.2, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.25 }}
    >
      <div className={'Project__Header'}>
        <div className={'Project__Header__ButtonWrapper'}>
          <button className={'Project__Header__CloseButton'} onClick={closeHandler}>
            <span>{'<'}</span>
          </button>
          <p className={'Project__Header__Name'}>{project.name}</p>
        </div>
      </div>

      <div className={'Project__ContentContainer'}>
        <div className={'Project__ImageContainerWrapper'}>
          {(project.image &&
            <div className={'Project__ImageContainer'}>
              <img alt={project.title || ''} src={isValidImageUrl(project?.image) ? project.image : '/assets/img/dash-electrum-icon.png'}
                width={220} height={220} />
            </div>
          )}
        </div>
        <div className={'Project__Description'}>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{`${project.description}`}</ReactMarkdown>
        </div>
      </div>

      {(project.url &&
        <Link
          className={'Service__Link'}
          href={project.url}
          target={'_blank'}
        >
          <span>Go to</span>
        </Link>
      )}
    </m.div>
  )
}

export default Project
