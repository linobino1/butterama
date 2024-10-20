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
    image: media.get('daniel')?.id,
    info,
  },
  {
    name: 'Laszlo Hegner',
    image: media.get('laszlo')?.id,
    info,
  },
  {
    name: 'Federico Corrazzini',
    image: media.get('freddy')?.id,
    info,
  },
]
