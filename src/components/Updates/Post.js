import Link from 'next/link'
import Image from 'next/image'
import { motion as m } from 'framer-motion'
import { PostTypeEnum } from '../../enums/postTypeEnum'
import './Post.scss'

const ContentWrapper = ({ children, externalLink }) => {
  if (!externalLink) {
    return <div className={'Post__ContentWrapper'}>{children}</div>
  }

  return (
    <Link
      href={externalLink}
      className={'Post__ContentWrapper'}
      target={'_blank'}
    >
      {children}
    </Link>
  )
}

function Post ({ post, id }) {
  const postClassMapping = {
    [PostTypeEnum.STATIC]: 'Post Post--static',
    [PostTypeEnum.TWITTER]: 'Post Post--twitter',
    [PostTypeEnum.YOUTUBE]: 'Post Post--youtube'
  }

  return (
    <m.div
      className={postClassMapping[post.type]}
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      whileHover={{
        x: -5,
        y: -5,
        transition: { duration: 0.5 }
      }}
      transition={{ duration: 0.5, delay: id / 10 }}
    >
      <ContentWrapper externalLink={post.externalLink}>
        {(post.imgSrc &&
          <div className={'Post__ImageContainer'}>
            <Image alt={''} src={post.imgSrc} width={300} height={300}/>
          </div>
        )}
        <div className={'Post__ContentContainer'}>
          <div className={'Post__Content'} style={{ whiteSpace: 'pre-line' }}>{post.content}</div>
          <small>{ post.date }</small>
        </div>
      </ContentWrapper>
    </m.div>
  )
}

export default Post
