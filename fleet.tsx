'use client';

import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const fleet = [
  {
    name: 'Modern SUV',
    tags: ['5 Seater', 'Automatic', 'AC'],
    image: PlaceHolderImages.find((img) => img.id === 'car-suv'),
  },
  {
    name: 'Luxury Sedan',
    tags: ['4 Seater', 'Automatic', 'Premium'],
    image: PlaceHolderImages.find((img) => img.id === 'car-sedan'),
  },
  {
    name: 'Spacious Van',
    tags: ['8 Seater', 'Manual', 'Group Travel'],
    image: PlaceHolderImages.find((img) => img.id === 'car-van'),
  },
  {
    name: 'Compact Hatchback',
    tags: ['4 Seater', 'Automatic', 'City Drive'],
    image: {
      imageUrl: 'https://picsum.photos/seed/11/600/400',
      description: 'A red compact car.',
      imageHint: 'red hatchback',
    },
  },
];

export default function Fleet() {
  return (
    <section id="fleet" className="bg-card py-20 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-4xl font-bold text-primary md:text-5xl">
            Our Modern Fleet
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            A diverse range of vehicles to suit every need, from solo trips to
            family vacations.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {fleet.map((vehicle, index) => (
              <CarouselItem
                key={index}
                className="md:basis-1/2 lg:basis-1/3"
              >
                <div className="p-1">
                  <Card className="overflow-hidden">
                    <CardContent className="flex aspect-video items-center justify-center p-0">
                      {vehicle.image && (
                        <Image
                          src={vehicle.image.imageUrl}
                          alt={vehicle.image.description}
                          width={600}
                          height={400}
                          className="h-full w-full object-cover"
                          data-ai-hint={vehicle.image.imageHint}
                        />
                      )}
                    </CardContent>
                    <div className="p-6">
                      <h3 className="text-xl font-bold">{vehicle.name}</h3>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {vehicle.tags.map((tag) => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="ml-14" />
          <CarouselNext className="mr-14" />
        </Carousel>
      </div>
    </section>
  );
}
