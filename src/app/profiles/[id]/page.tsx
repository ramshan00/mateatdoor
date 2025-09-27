import { getProfileById } from '@/lib/data';
import { notFound } from 'next/navigation';
import { ProfileDetails } from '@/components/profile-details';

type ProfilePageProps = {
  params: {
    id: string;
  };
};

export default function ProfilePage({ params }: ProfilePageProps) {
  const profile = getProfileById(params.id);

  if (!profile) {
    notFound();
  }

  return <ProfileDetails profile={profile} />;
}
