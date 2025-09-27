import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import type { Profile } from '@/lib/types';
import { MapPin, DollarSign, University } from 'lucide-react';

export function ProfileCard({ profile }: { profile: Profile }) {
  const image = getPlaceholderImage(profile.imageId);

  return (
    <Card className="glassmorphic overflow-hidden transition-all duration-300 hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/10">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          {image && (
            <Image
              src={image.imageUrl}
              alt={image.description}
              data-ai-hint={image.imageHint}
              fill
              className="object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
      </CardHeader>
      <CardContent className="p-4 relative -mt-10 z-10">
        <CardTitle className="text-xl font-bold text-white">{profile.name}</CardTitle>
        <div className="mt-2 space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <University className="h-4 w-4 text-primary" />
            <span>{profile.university}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            <span>{profile.city}</span>
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-primary" />
            <span>Budget: PKR {profile.budget.toLocaleString()}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full button-glow">
          <Link href={`/profiles/${profile.id}`}>View Profile</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
