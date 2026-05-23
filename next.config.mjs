import nextMDX from '@next/mdx'
import rehypeShikiFromHighlighter from '@shikijs/rehype/core'
import { recmaImportImages } from 'recma-import-images'
import remarkGfm from 'remark-gfm'
import { remarkRehypeWrap } from 'remark-rehype-wrap'
import rehypeUnwrapImages from 'rehype-unwrap-images'
import { createHighlighter } from 'shiki'
import { createCssVariablesTheme } from 'shiki/core'

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'mdx'],
}

export default async function config() {
  const cssVariablesTheme = createCssVariablesTheme({
    name: 'css-variables',
    variablePrefix: '--shiki-',
  })

  const highlighter = await createHighlighter({
    themes: [cssVariablesTheme],
    langs: [
      'javascript',
      'typescript',
      'jsx',
      'tsx',
      'json',
      'bash',
      'html',
      'css',
      'markdown',
      'mdx',
    ],
  })

  const withMDX = nextMDX({
    extension: /\.mdx$/,
    options: {
      recmaPlugins: [recmaImportImages],
      rehypePlugins: [
        [
          rehypeShikiFromHighlighter,
          highlighter,
          {
            theme: 'css-variables',
          },
        ],
        rehypeUnwrapImages,
        [
          remarkRehypeWrap,
          {
            node: { type: 'mdxJsxFlowElement', name: 'Typography' },
            start: ':root > :not(mdxJsxFlowElement)',
            end: ':root > mdxJsxFlowElement',
          },
        ],
      ],
      remarkPlugins: [remarkGfm],
    },
  })

  return withMDX(nextConfig)
}
