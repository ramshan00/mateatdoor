import profilesData from './data/profiles.json';
import { type Profile } from './types';

const profiles: Profile[] = profilesData as Profile[];

export const getProfiles = (): Profile[] => {
  // In a real app, this would fetch from an API or database.
  return profiles;
};

export const getProfileById = (id: string): Profile | undefined => {
  return profiles.find(p => p.id === id);
};

export const addProfile = (profile: Omit<Profile, 'id'>): Profile => {
  // This is a mock implementation. In a real app, this would post to an API.
  const newProfile: Profile = {
    id: (profiles.length + 1).toString(),
    ...profile,
  };
  profiles.push(newProfile);
  console.log("New profile added (mock):", newProfile);
  return newProfile;
}
