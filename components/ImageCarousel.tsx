"use client"

import * as React from "react"
import Image from "next/image"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

const foodImages = [
  "/food_images/01_102bf777a7aac9e9_ffd640b0f9bc72838f2ebbee501a5d4b.jpeg",
  "/food_images/02_9853dedcc4430259_b4facf495c22df52f3ca635379ebe613.jpeg",
  "/food_images/03_bdcaa2705d3ca163_70aa2a4db7f990373ca9c376323e3dea.jpeg",
  "/food_images/04_66fb73536c4f0159_70aa2a4db7f990373ca9c376323e3dea.jpeg",
  "/food_images/05_01b7a50c76b77193_70aa2a4db7f990373ca9c376323e3dea.jpeg",
  "/food_images/06_ce40084dd5f5c768_70aa2a4db7f990373ca9c376323e3dea.jpeg",
  "/food_images/07_d00dc5da281625cd_0fb376d1da56c05644450062d25c5c84.jpeg",
  "/food_images/08_c70e4c6eb34b09c1_0fb376d1da56c05644450062d25c5c84.jpeg",
  "/food_images/09_9eea7f91bbd03784_70aa2a4db7f990373ca9c376323e3dea.jpeg",
  "/food_images/10_bb8ad9b20a92f672_0fb376d1da56c05644450062d25c5c84.jpeg",
];

export function ImageCarousel() {
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  )

  return (
    <Carousel
      plugins={[plugin.current]}
      className="w-full max-w-5xl mx-auto"
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.reset}
    >
      <CarouselContent>
        {foodImages.map((image, index) => (
          <CarouselItem key={index}>
            <div className="relative w-full h-[400px] md:h-[500px]">
              <Image
                src={image}
                alt={`Food image ${index + 1}`}
                fill
                className="object-cover rounded-lg"
                priority={index === 0}
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-4" />
      <CarouselNext className="right-4" />
    </Carousel>
  )
}
