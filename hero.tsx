import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-road-trip');

  return (
    <section
      id="home"
      className="relative flex h-[85vh] min-h-[600px] w-full items-center justify-center text-center text-white"
    >
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          priority
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex flex-col items-center gap-6 px-4">
        <h1 className="font-headline text-5xl font-bold tracking-tight text-white drop-shadow-md md:text-7xl">
          Explore the World with RJSTV Travels
        </h1>
        <p className="max-w-3xl text-lg text-white/90 drop-shadow-sm md:text-xl">
          Your journey begins here. Discover seamless car rentals, unforgettable
          tours, and professional chauffeur services tailored to your needs.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <a href="#booking">Book Your Ride</a>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white bg-transparent text-white hover:bg-white/10">
            <a href="#tours">View Tour Packages</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
