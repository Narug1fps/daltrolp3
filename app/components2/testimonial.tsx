"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Play } from "lucide-react"
import Image from "next/image"

interface Testimonial {
  id: string
  name: string
  youtubeUrl: string
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Priscilla Ramos",
    youtubeUrl: "https://youtu.be/FMtOkxWcNMk?si=mFYuTX-7OqasY2H8",

  },
  {
    id: "2",
    name: "Paulo Lima",
    youtubeUrl: "https://youtu.be/6D1g1-mNwM0?si=2jhTcYrNrIddz93w",
  
  },
  {
    id: "3",
    name: "Nelsina Martins",
    youtubeUrl: "https://youtu.be/p8SCJUWKMow?si=FdrinNSYyUTksdb_",
  
  },

  
]

const getYouTubeVideoId = (url: string): string | null => {
  const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/
  const match = url.match(regex)
  return match ? match[1] : null
}

const getYouTubeThumbnail = (url: string): string => {
  const videoId = getYouTubeVideoId(url)
  return videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : "/placeholder.svg"
}

const getYouTubeEmbedUrl = (url: string): string => {
  const videoId = getYouTubeVideoId(url)
  return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1` : ""
}

export default function TestimonialTestimonial() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setIsPlaying(false)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsPlaying(false)
  }

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index)
    setIsPlaying(false)
  }

  const playVideo = () => {
    setIsPlaying(true)
  }

  useEffect(() => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current
      const cardWidth = 320 // w-80 = 320px
      const gap = 16 // gap-4 = 16px
      const scrollPosition = currentIndex * (cardWidth + gap)

      container.scrollTo({
        left: scrollPosition,
        behavior: "smooth",
      })
    }
  }, [currentIndex])

  return (
    <section className="py-16 px-4 bg-black text-center">
        <h2 className="text-white text-5xl p-4 font-bold">Depoimentos</h2>
      <div className="max-w-7xl mx-auto">b
        {/* Main Video Display */}
        <div className="flex flex-col items-center gap-8 mb-12">
          {/* Featured Video */}
          <div className="relative w-full max-w-sm mx-auto flex items-center gap-4">
            {/* Left Navigation Button */}
            <Button
              onClick={prevTestimonial}
              variant="outline"
              size="lg"
              className="rounded-full w-12 h-12 cursor-pointer p-0 bg-card/80 backdrop-blur-sm border-0 hover:bg-primary hover:text-accent-foreground shadow-lg flex-shrink-0"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            {/* Video Container */}
            <Card className="relative border-0 overflow-hidden bg-card/80  shadow-lg hover:shadow-xl transition-shadow duration-300 flex-1">
              <div className="aspect-[9/16] relative">
                {isPlaying ? (
                  <iframe
                    src={getYouTubeEmbedUrl(testimonials[currentIndex].youtubeUrl)}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title={`Depoimento de ${testimonials[currentIndex].name}`}
                  />
                ) : (
                  <>
                    <Image
                      src={getYouTubeThumbnail(testimonials[currentIndex].youtubeUrl) || "/placeholder.svg"}
                      alt={`Depoimento de ${testimonials[currentIndex].name}`}
                      className="w-full h-full object-cover"
                      width={1080}
                      height={1920}
                    />

                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <Button
                        onClick={playVideo}
                        size="lg"
                        className="rounded-full w-16 h-16 bg-card/80 cursor-pointer hover:scale-110 duration-300 text-primary-foreground shadow-lg hover:scale-105 transition-all duration-200 "
                      >
                        <Play className="w-6 h-6 ml-1 text-black hover:text-white "  />
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </Card>

            {/* Right Navigation Button */}
            <Button
              onClick={nextTestimonial}
              variant="outline"
              size="lg"
              className="rounded-full w-12 h-12 p-0 border-0 bg-card/80 backdrop-blur-sm cursor-pointer hover:bg-primary hover:text-accent-foreground shadow-lg flex-shrink-0"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex items-center justify-center ">
            <span className="text-sm text-uted-foregroundm bg-card/80 px-3 py-1 rounded-full">
              {currentIndex + 1} de {testimonials.length}
            </span>
          </div>
        </div>

        {/* Horizontal Slider */}
        <div className="relative  ">
          <div
            ref={scrollContainerRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 pt-2  "
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {testimonials.map((testimonial, index) => (
              <Card
                key={testimonial.id}
                className={`flex-shrink-0 w-80 cursor-pointer bg-card/80 transition-all duration-300 hover:shadow-lg ${
                  index === currentIndex ? "ring-2 border-primary  border-4 shadow-lg scale-105" : "hover:scale-102"
                }`}
                onClick={() => goToTestimonial(index)}
              >
                <div className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-20 flex-shrink-0">
                      <Image
                        src={getYouTubeThumbnail(testimonial.youtubeUrl) || "/placeholder.svg"}
                        alt={`${testimonial.name} thumbnail`}
                        className="w-full h-full object-cover rounded-md"
                        width={1920}
                        height={1080}
                      />
                      <div className="absolute inset-0 bg-black/20 rounded-md flex items-center justify-center">
                        <Play className="w-4 h-4 text-white" fill="currentColor" />
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground truncate">{testimonial.name}</h4>    
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Scroll Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  index === currentIndex ? "bg-primary w-8" : "bg-border hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
