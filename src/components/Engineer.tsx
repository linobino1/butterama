import type { Engineer as EngineerType, Media } from '@/payload-types'
import Heading from './Heading'
import Image from './Image'
import Card from './Card'
import RichText from './RichText'
import NextImage from 'next/image'

type Props = React.HtmlHTMLAttributes<HTMLDivElement> & {
  engineer: EngineerType
}

const Engineer: React.FC<Props> = ({ engineer, className, ...props }) => {
  const { name, portrait, info, contact } = engineer

  return (
    <Card {...props}>
      {portrait && (
        <Image image={portrait as Media} alt={`portrait of ${name}`} className="w-full" />
      )}
      <Heading level={3} size="lg" className="mt-4">
        {name}
      </Heading>
      <div className="flex items-center w-full text-lg gap-6 mt-3">
        {contact?.email && (
          <a
            className="i-teenyicons:envelope-solid flex"
            href={`mailto:${contact.email}`}
            aria-label={`send an email to ${contact.email}`}
          />
        )}
        {contact?.linkedIn && (
          <a
            href={contact.linkedIn}
            aria-label={`visit ${name}'s LinkedIn profile`}
            className="flex items-center"
          >
            <NextImage
              src="/img/linkedin.svg"
              alt="LinkedIn logo"
              width={24}
              height={24}
              className="h-1em w-auto"
            />
          </a>
        )}
        {contact?.instagram && (
          <a
            href={contact.instagram}
            aria-label={`visit ${name}'s LinkedIn profile`}
            className="flex items-center"
          >
            <NextImage
              src="/img/instagram.svg"
              alt="LinkedIn logo"
              width={24}
              height={24}
              className="h-1em w-auto"
            />
          </a>
        )}
      </div>
      <RichText json={info} className="mt-4" enableMarginBlock={false} />
    </Card>
  )
}
export default Engineer
