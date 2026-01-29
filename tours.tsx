import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const tourPackages = [
  {
    title: 'Mountain Majesty Retreat',
    description:
      'Experience the breathtaking beauty of serene mountain landscapes. 5 days & 4 nights.',
    price: '$899 / person',
    image: PlaceHolderImages.find((img) => img.id === 'tour-mountains'),
  },
  {
    title: 'Coastal Paradise Escape',
    description:
      'Relax on pristine beaches and enjoy the tropical sun. 7 days & 6 nights.',
    price: '$1299 / person',
    image: PlaceHolderImages.find((img) => img.id === 'tour-beach'),
  },
  {
    title: 'Historic City Explorer',
    description:
      'Walk through history in ancient city streets and discover timeless stories. 4 days & 3 nights.',
    price: '$749 / person',
    image: PlaceHolderImages.find((img) => img.id === 'tour-city'),
  },
];

export default function Tours() {
  return (
    <section id="tours" className="bg-background py-20 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-4xl font-bold text-primary md:text-5xl">
            Featured Tour Packages
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Handcrafted itineraries for memories that last a lifetime. Book your
            next adventure with us.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {tourPackages.map((tour) => (
            <Card key={tour.title} className="flex flex-col overflow-hidden">
              {tour.image && (
                <Image
                  src={tour.image.imageUrl}
                  alt={tour.image.description}
                  width={600}
                  height={400}
                  className="h-60 w-full object-cover"
                  data-ai-hint={tour.image.imageHint}
                />
              )}
              <CardHeader>
                <CardTitle className="font-headline text-2xl">
                  {tour.title}
                </CardTitle>
                <CardDescription>{tour.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow"></CardContent>
              <CardFooter className="flex items-center justify-between">
                <p className="font-bold text-primary">{tour.price}</p>
                <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <a href="#booking">Plan Your Trip</a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
