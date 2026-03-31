import * as React from 'react'
import { Container } from '@/components/Container'

export default function Photography() {
  const photos = [
    'https://picsum.photos/seed/photo1/800/600',
    'https://picsum.photos/seed/photo2/600/800',
    'https://picsum.photos/seed/photo3/800/800',
    'https://picsum.photos/seed/photo4/800/500',
    'https://picsum.photos/seed/photo5/600/700',
    'https://picsum.photos/seed/photo6/800/600',
  ]

  return (
    <Container className="mt-16 sm:mt-32">
      <header className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-5xl">
          Through my lens.
        </h1>
        <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
          Beyond coding, I love capturing the world around me. Here is a collection of my favorite moments and visual stories.
        </p>
      </header>
      <div className="mt-16 sm:mt-20 columns-1 gap-5 sm:columns-2 md:columns-3">
        {photos.map((photo, idx) => (
          <div key={idx} className="mb-5 break-inside-avoid">
            <img
              src={photo}
              alt={`Photography ${idx + 1}`}
              className="w-full rounded-2xl object-cover transition duration-300 hover:scale-[1.02] hover:shadow-lg"
              referrerPolicy="no-referrer"
            />
          </div>
        ))}
      </div>
    </Container>
  )
}
