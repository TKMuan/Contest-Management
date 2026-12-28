import { createFileRoute } from '@tanstack/react-router'
import { Hero } from '#/components/hero'
import { Analytics } from '#/components/analytics'
import { Newsletter } from '#/components/newsletter'
import { Cards } from '#/components/cards'
import { Footer } from '#/components/footer'

export const Route = createFileRoute('/info')({ component: Home })

function Home() {
  return (
    <>
      <Hero />
      <Analytics />
      <Newsletter />
      <Cards/>
      <Footer/>
    </>
  )
}