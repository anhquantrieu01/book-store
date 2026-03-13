"use client";

import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

type Props = {
  children: React.ReactNode[];
  itemClassName?: string;
  autoplay?: boolean;
};

export default function ProductCarousel({
  children,
  itemClassName = "pl-4 basis-[200px]",
  autoplay = true,
}: Props) {
  const plugin = useRef(
    Autoplay({
      delay: 3000,
      stopOnInteraction: true,
    })
  );

  return (
    <Carousel plugins={autoplay ? [plugin.current] : []} className="w-full">
      <CarouselContent className="-ml-4">

        {children.map((child, index) => (
          <CarouselItem key={index} className={itemClassName}>
            {child}
          </CarouselItem>
        ))}

      </CarouselContent>

      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}