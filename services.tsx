import {
  Car,
  Map,
  UserCheck,
  Plane,
  Briefcase,
  ShieldCheck,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const services = [
  {
    icon: <Car className="h-10 w-10 text-accent" />,
    title: 'Car Rentals',
    description:
      'Choose from our wide range of well-maintained cars for your personal or business needs.',
  },
  {
    icon: <Map className="h-10 w-10 text-accent" />,
    title: 'Local & Outstation Tours',
    description:
      'Explore hidden gems and popular destinations with our curated tour packages.',
  },
  {
    icon: <UserCheck className="h-10 w-10 text-accent" />,
    title: 'Chauffeur Services',
    description:
      'Travel in style and comfort with our professional, experienced chauffeurs.',
  },
  {
    icon: <Plane className="h-10 w-10 text-accent" />,
    title: 'Airport Transfers',
    description:
      'Reliable and punctual airport pickup and drop services for a hassle-free journey.',
  },
  {
    icon: <Briefcase className="h-10 w-10 text-accent" />,
    title: 'Corporate Travel',
    description:
      'Efficient and premium travel solutions for your business requirements.',
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-accent" />,
    title: 'Safety & Comfort',
    description:
      'Your safety is our priority. All our vehicles are insured and regularly inspected.',
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-background py-20 sm:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-4xl font-bold text-primary md:text-5xl">
            Our Premium Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            We offer a complete range of travel solutions with a focus on
            reliability, safety, and customer satisfaction.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card
              key={service.title}
              className="transform-gpu transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <CardHeader className="items-center">
                {service.icon}
                <CardTitle className="pt-4 text-center text-xl font-bold">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
