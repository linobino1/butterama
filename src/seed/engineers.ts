import { Engineer, Media } from '@/payload-types'
import { RequiredDataFromCollection } from 'payload'

const info: Engineer['info'] = {
  root: {
    children: [
      {
        children: [
          {
            detail: 0,
            format: 0,
            mode: 'normal',
            style: '',
            text: 'Daniel Nentwig, music producer, composer and performer, audio engineer at Butterama Studio Berlin and on the road. Latest Projects: The Working Elite, Dena, Hess Is More, Otto von Bismarck, …',
            type: 'text',
            version: 1,
          },
        ],
        direction: 'ltr',
        format: '',
        indent: 0,
        type: 'paragraph',
        version: 1,
        textFormat: 0,
        textStyle: '',
      },
    ],
    direction: 'ltr',
    format: '',
    indent: 0,
    type: 'root',
    version: 1,
  },
}

export const engineers = ({
  media,
}: {
  media: Map<string, Media>
}): RequiredDataFromCollection<Engineer>[] => [
  {
    name: 'Daniel Nentwig',
    portrait: media.get('daniel')?.id,
    info,
    contact: {
      email: 'daniel@butterama.com',
      linkedIn: 'https://www.linkedin.com/in/daniel-nentwig-1b1b3b1/',
      instagram: 'https://www.instagram.com/danielnentwig/',
    },
  },
  {
    name: 'Laszlo Hegner',
    portrait: media.get('laszlo')?.id,
    info,
    contact: {
      email: 'laszlo@butterama.com',
      instagram: 'https://www.instagram.com/danielnentwig/',
    },
  },
  {
    name: 'Federico Corrazzini',
    portrait: media.get('freddy')?.id,
    info,
    contact: {
      email: 'freddy@butterama.com',
      linkedIn: 'https://www.linkedin.com/in/daniel-nentwig-1b1b3b1/',
    },
  },
]
