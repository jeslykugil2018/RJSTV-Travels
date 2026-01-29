'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Wand2 } from 'lucide-react';

const formSchema = z.object({
  interests: z.string().min(3, 'Please tell us your interests.'),
  budget: z.string().min(1, 'Please select a budget.'),
  days: z.coerce
    .number()
    .min(1, 'Trip must be at least 1 day.')
    .max(30, 'Trip cannot be longer than 30 days.'),
});

type Trip = {
  destination: string;
  duration: string;
  itinerary: string[];
  estimatedCost: string;
};

const mockTrip: Trip = {
  destination: 'The Swiss Alps',
  duration: '7 Days',
  itinerary: [
    "Day 1-2: Explore Zurich's old town and lake.",
    'Day 3: Train to Lucerne, visit Chapel Bridge.',
    'Day 4-5: Hike in the Interlaken region.',
    'Day 6: Visit the Jungfraujoch - Top of Europe.',
    'Day 7: Return to Zurich for departure.',
  ],
  estimatedCost: '$2,500 per person',
};

export default function AiTripPlanner() {
  const [isLoading, setIsLoading] = useState(false);
  const [trip, setTrip] = useState<Trip | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      interests: '',
      budget: '',
      days: 7,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setTrip(null);
    // Here you would call your GenAI flow.
    // We are mocking the response for demonstration.
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setTrip(mockTrip);
    setIsLoading(false);
  }

  return (
    <section id="ai-planner" className="bg-card py-20 sm:py-24">
      <div className="container mx-auto grid grid-cols-1 items-center gap-12 px-4 md:grid-cols-2 md:px-6">
        <div className="space-y-4">
          <h2 className="font-headline text-4xl font-bold text-primary md:text-5xl">
            Let's Plan Your Next Adventure
          </h2>
          <p className="text-lg text-muted-foreground">
            Not sure where to go? Tell our AI trip planner your preferences, and
            get a personalized travel recommendation in seconds.
          </p>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="interests"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Interests</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., hiking, beaches, history"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="budget"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Budget</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a budget" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="budget">Budget</SelectItem>
                          <SelectItem value="mid-range">Mid-range</SelectItem>
                          <SelectItem value="luxury">Luxury</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="days"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Number of Days</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Generate Trip
              </Button>
            </form>
          </Form>
        </div>
        <div className="flex h-full min-h-[400px] items-center justify-center rounded-lg border-2 border-dashed border-border bg-background p-8">
          {isLoading && (
            <div className="flex flex-col items-center gap-4 text-center">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <h3 className="font-headline text-2xl font-semibold">
                Crafting your adventure...
              </h3>
              <p className="text-muted-foreground">
                Our AI is exploring the globe for your perfect trip.
              </p>
            </div>
          )}
          {!isLoading && trip && (
            <Card className="w-full animate-in fade-in-50">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">
                  Your Trip to {trip.destination}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-bold">Duration: {trip.duration}</h4>
                  <h4 className="font-bold">
                    Est. Cost: {trip.estimatedCost}
                  </h4>
                </div>
                <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                  {trip.itinerary.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
          {!isLoading && !trip && (
            <div className="text-center">
              <Wand2 className="mx-auto h-12 w-12 text-muted-foreground" />
              <p className="mt-4 text-muted-foreground">
                Your personalized trip plan will appear here.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
