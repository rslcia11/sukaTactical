'use client'

import { useState } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

interface ProductGalleryProps {
  images: string[]
  name: string
}

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const displayImages = images.length > 0 ? images : ['/images/placeholder.jpg']

  return (
    <div className="flex flex-col-reverse gap-4 lg:flex-row lg:gap-6">
      {/* Thumbnails */}
      {displayImages.length > 1 && (
        <div className="flex gap-3 lg:flex-col">
          {displayImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedIndex(index)}
              className={cn(
                'relative h-16 w-16 flex-shrink-0 overflow-hidden border-2 transition-colors lg:h-20 lg:w-20',
                selectedIndex === index
                  ? 'border-primary'
                  : 'border-transparent hover:border-border'
              )}
              aria-label={`Ver imagen ${index + 1}`}
            >
              <Image
                src={image}
                alt={`${name} - imagen ${index + 1}`}
                fill
                className="object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}

      {/* Main Image */}
      <div className="relative aspect-square flex-1 overflow-hidden bg-muted">
        <Image
          src={displayImages[selectedIndex]}
          alt={name}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
        />
        
        {/* Decorative corners */}
        <div className="absolute left-4 top-4 h-8 w-8 border-l-2 border-t-2 border-primary/50" />
        <div className="absolute bottom-4 right-4 h-8 w-8 border-b-2 border-r-2 border-primary/50" />
      </div>
    </div>
  )
}
