export interface Profile {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  university: string;
  city: string;
  budget: number;
  cleanliness: 'Neat' | 'Moderate' | 'Messy';
  sleepSchedule: 'Early Bird' | 'Night Owl';
  studyHabits: 'In Room' | 'Library/Common Area' | 'Varies';
  foodPreferences: 'Vegetarian' | 'Non-Vegetarian' | 'Vegan' | 'Anything';
  contactNumber: string;
  bio: string;
  imageId: string;
}
