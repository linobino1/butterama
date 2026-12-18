import {
  BlockquoteFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
  LinkFeature,
  UnorderedListFeature,
  ParagraphFeature,
} from '@payloadcms/richtext-lexical'

export const defaultEditor = lexicalEditor({
  features({ defaultFeatures }) {
    return [
      InlineToolbarFeature(),
      ParagraphFeature(),
      HeadingFeature({ enabledHeadingSizes: ['h3', 'h4'] }),
      LinkFeature({ enabledCollections: [] }),
      ...defaultFeatures.filter((feature) =>
        ['bold', 'underline', 'blockquote'].includes(feature.key),
      ),
      BlockquoteFeature(),
      UnorderedListFeature(),
    ]
  },
})
