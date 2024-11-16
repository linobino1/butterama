import { Engineer, LandingPage, Media, Release } from '@/payload-types'
import { RequiredDataFromCollection } from 'payload'

export const landingPage = ({
  media,
  featuredReleases,
  engineers,
}: {
  media: Map<string, Media>
  featuredReleases: Release[]
  engineers: Engineer[]
}): RequiredDataFromCollection<LandingPage> => ({
  buzzwords: [
    {
      text: 'No Click - No Headphones',
    },
    {
      text: 'Crumar Museum Neukölln',
    },
    {
      text: 'We care about Music',
    },
    {
      text: '1st Take Lovers',
    },
    {
      text: 'band recording, mixing, mastering, drum tracking, vocal recording, production, co writing, remixing, sound design',
    },
  ],
  featuredReleases: featuredReleases.map((release) => release.id),
  team: engineers.map((engineer) => engineer.id),
  sliders: [
    { items: [media.get('studio')?.id as string] },
    { items: [media.get('studio')?.id as string] },
  ],
  freeText: {
    root: {
      children: [
        {
          children: [
            {
              detail: 0,
              format: 0,
              mode: 'normal',
              style: '',
              text: 'Services',
              type: 'text',
              version: 1,
            },
          ],
          direction: 'ltr',
          format: 'center',
          indent: 0,
          type: 'heading',
          version: 1,
          tag: 'h2',
        },

        {
          children: [
            {
              detail: 0,
              format: 0,
              mode: 'normal',
              style: '',
              text: 'Music Production',
              type: 'text',
              version: 1,
            },
          ],
          direction: 'ltr',
          format: 'center',
          indent: 0,
          type: 'heading',
          version: 1,
          tag: 'h3',
        },

        {
          children: [
            {
              detail: 0,
              format: 0,
              mode: 'normal',
              style: '',
              text: 'Butterama is located in Berlin Neukölln, in close neighborhood to beautiful garden homes, various techno clubs, the biggest hotel in europe and the autobahn that connects downtwon kreuzberg to airport schönefeld; carefully hidden amongst car workshops, warehouses and party locations.',
              type: 'text',
              version: 1,
            },
          ],
          direction: 'ltr',
          format: 'justify',
          indent: 0,
          type: 'paragraph',
          version: 1,
          textFormat: 0,
          textStyle: '',
        },
        {
          children: [
            {
              detail: 0,
              format: 0,
              mode: 'normal',
              style: '',
              text: 'Sound Design',
              type: 'text',
              version: 1,
            },
          ],
          direction: 'ltr',
          format: 'center',
          indent: 0,
          type: 'heading',
          version: 1,
          tag: 'h3',
        },

        {
          children: [
            {
              detail: 0,
              format: 0,
              mode: 'normal',
              style: '',
              text: '75 square meter, 1 recording room, 1 control room, day light, digital & analog recording enviroment, vintage & hi end, specialized on live recordings, neumann & gefell tube & condenser microphones, classic dynamic & ribbon microphones, rare tube amps & instruments, well kept collection of drums & cymbals, synths & sampler...',
              type: 'text',
              version: 1,
            },
          ],
          direction: 'ltr',
          format: 'justify',
          indent: 0,
          type: 'paragraph',
          version: 1,
          textFormat: 0,
          textStyle: '',
        },
        {
          children: [
            {
              detail: 0,
              format: 0,
              mode: 'normal',
              style: '',
              text: 'Remote Recording',
              type: 'text',
              version: 1,
            },
          ],
          direction: 'ltr',
          format: 'center',
          indent: 0,
          type: 'heading',
          version: 1,
          tag: 'h3',
        },

        {
          children: [
            {
              detail: 0,
              format: 0,
              mode: 'normal',
              style: '',
              text: 'sebastian maschat & daniel nentwig started in 1999 with a recording studio in their living room and since then recorded and played with many artist: zekuschex, extra produktionen, king khan, doug paisley, two chix & a beer, the whitest boy alive, dena, otto von bismarck, hess is more',
              type: 'text',
              version: 1,
            },
          ],
          direction: 'ltr',
          format: 'justify',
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
  },
  freeText2: {
    root: {
      children: [
        {
          children: [
            {
              detail: 0,
              format: 0,
              mode: 'normal',
              style: '',
              text: 'Studio',
              type: 'text',
              version: 1,
            },
          ],
          direction: 'ltr',
          format: 'center',
          indent: 0,
          type: 'heading',
          version: 1,
          tag: 'h2',
        },

        {
          children: [
            {
              detail: 0,
              format: 0,
              mode: 'normal',
              style: '',
              text: 'Butterama is located in Berlin Neukölln, in close neighborhood to beautiful garden homes, various techno clubs, the biggest hotel in europe and the autobahn that connects downtwon kreuzberg to airport schönefeld; carefully hidden amongst car workshops, warehouses and party locations.',
              type: 'text',
              version: 1,
            },
          ],
          direction: 'ltr',
          format: 'justify',
          indent: 0,
          type: 'paragraph',
          version: 1,
          textFormat: 0,
          textStyle: '',
        },

        {
          children: [
            {
              detail: 0,
              format: 0,
              mode: 'normal',
              style: '',
              text: '75 square meter, 1 recording room, 1 control room, day light, digital & analog recording enviroment, vintage & hi end, specialized on live recordings, neumann & gefell tube & condenser microphones, classic dynamic & ribbon microphones, rare tube amps & instruments, well kept collection of drums & cymbals, synths & sampler...',
              type: 'text',
              version: 1,
            },
          ],
          direction: 'ltr',
          format: 'justify',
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
  },
})
