import { ProfileCard } from '@/components/profile-card';
import { getProfiles } from '@/lib/data';
import type { Profile } from '@/lib/types';

export default function DashboardPage() {
  const profiles: Profile[] = getProfiles();

  return (
    <div className="container py-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl text-gradient-primary">
          Find Your Match
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Browse profiles of students looking for roommates.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {profiles.map((profile) => (
          <ProfileCard key={profile.id} profile={profile} />
        ))}
      </div>
    </div>
  );
}
