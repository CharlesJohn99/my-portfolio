import Head from 'next/head'
import { useEffect } from 'react'
import path from 'path'
import fs from 'fs'

export default function Home({ bodyHtml }) {
  useEffect(() => {
    const wrapper = document.querySelector('.div-wrapper')
    if (!wrapper) return
    const text = wrapper.querySelector('.text-wrapper-26')
    if (!text) return
    const originalText = text.textContent
    const clickedText = 'Message Sent!'

    const handler = () => {
      text.textContent = clickedText
      setTimeout(() => (text.textContent = originalText), 2000)
    }

    wrapper.addEventListener('click', handler)
    return () => wrapper.removeEventListener('click', handler)
  }, [])

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="utf-8" />
        <title>Charles John S. Dimpas — Portfolio</title>
      </Head>
      <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />
    </>
  )
}

export async function getStaticProps() {
  const filePath = path.join(process.cwd(), 'portfolio.html')
  let file = ''
  try {
    file = fs.readFileSync(filePath, 'utf8')
  } catch (e) {
    console.warn('portfolio.html not found at project root. Please keep it in the project root.')
    file = '<div class="desktop">\n  <p>portfolio.html not found. Place your original file at the project root.</p>\n</div>'
  }

  // extract body contents
  const match = file.match(/<body[^>]*>([\s\S]*?)<\/body>/i)
  const bodyHtml = match ? match[1] : file

  return { props: { bodyHtml } }
}
