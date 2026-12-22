import { motion as m } from 'framer-motion'
import Image from 'next/image'
import { Link } from 'react-router'
import './Menu.scss'

const menuItems = [
  // {
  //   href: '/',
  //   title: 'Updates',
  //   id: 'updates'
  // },
  {
    href: '/',
    title: 'Team',
    id: 'team'
  },
  {
    href: '/services',
    title: 'Services',
    id: 'services'
  },
  {
    href: '/projects',
    title: 'Projects',
    id: 'projects'
  }
]

const Menu = ({ activeItem }) => {
  return (
    <m.div
      className={'Menu'}
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className={'Menu__Title'}>
        <Image src="/assets/pshenmic.svg" alt="pshenmic.dev" width={376} height={56} />
        :
      </div>

      <div className={'Menu__Items'}>
        {menuItems.map((link) =>
          <m.div
            key={'menuitem' + link.id}
            className={`Menu__Item ${activeItem === link.id ? 'active' : ''}`}
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 1 / 5 }}
          >
            <Link to={link.href}><span>{link.title}</span></Link>
          </m.div>
        )}
      </div>
    </m.div>
  )
}

export default Menu
