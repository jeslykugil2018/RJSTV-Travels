'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    name: 'Sarah L.',
    title: 'Family Vacation',
    quote:
      'RJSTV Travels made our family trip unforgettable. The car was clean, the driver was professional, and everything was perfectly on time. Highly recommended!',
    image: PlaceHolderImages.find((img) => img.id === 'testimonial-1'),
  },
  {
    name: 'Michael B.',
    title: 'Business Trip',
    quote:
      'I use their corporate travel solutions regularly. They are reliable, efficient, and always provide top-notch service. Takes the stress out of business travel.',
    image: PlaceHolderImages.find((img) => img.id === 'testimonial-2'),
  },
  {
    name: 'Emily & Tom',
    title: 'Mountain Tour',
    quote:
      "We booked a tour package to the mountains and it was the best decision. The itinerary was well-planned, and our guide was fantastic. We'll be back!",
    image: PlaceHolderImages.find((img) => img.id === 'testimonial-3'),
  },
  {
    name: 'David C.',
    title: 'Airport Transfer',
    quote:
      'The airport transfer was seamless. The driver was waiting for me right on time, and the vehicle was very comfortable. Excellent service from start to finish.',
    image: {
      imageUrl: 'https://picsum.photos/seed/12/100/100',
      description: 'A smiling man.',
      imageHint: 'smiling man',
    },
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-card py-20 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-4xl font-bold text-primary md:text-5xl">
            What Our Clients Say
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            We are proud to have served thousands of happy travelers. Here's
            what some of them have to say.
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
            {testimonials.map((testimonial, index) => (
              <CarouselItem
                key={index}
                className="p-4 md:basis-1/2 lg:basis-1/3"
              >
                <Card className="h-full">
                  <CardContent className="flex h-full flex-col items-center justify-center p-6 text-center">
                    <Avatar className="mb-4 h-20 w-20">
                      {testimonial.image && (
                        <AvatarImage
                          src={testimonial.image.imageUrl}
                          alt={testimonial.name}
                          data-ai-hint={testimonial.image.imageHint}
                        />
                      )}
                      <AvatarFallback>
                        {testimonial.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <p className="flex-grow text-lg italic text-foreground">
                      "{testimonial.quote}"
                    </p>
                    <div className="mt-4">
                      <p className="font-bold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.title}
                      </p>
                    </div>
                  </CardContent>
                </Card>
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
