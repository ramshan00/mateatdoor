'use client';

import { useEffect, useState } from 'react';
import type { Profile } from '@/lib/types';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Skeleton } from './ui/skeleton';
import { AlertCircle, BedDouble, Bot, DollarSign, Flag, HeartHandshake, MapPin, Phone, Scale, Utensils, Zap, BookOpen, University, CheckCircle } from 'lucide-react';
import { getProfileById } from '@/lib/data';
import { explainMatchCompatibility } from '@/ai/flows/explain-match-compatibility';
import { identifyPotentialRedFlags } from '@/ai/flows/identify-potential-red-flags';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';

function InfoPill({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string | number }) {
  return (
    <div className="flex flex-col items-center justify-center p-4 rounded-lg glassmorphic text-center">
      <Icon className="h-8 w-8 text-primary mb-2 glow-sm" />
      <span className="text-sm font-semibold text-muted-foreground">{label}</span>
      <span className="text-lg font-bold text-white">{value}</span>
    </div>
  );
}

export function ProfileDetails({ profile }: { profile: Profile }) {
  const image = getPlaceholderImage(profile.imageId);
  // For demonstration, we'll use the first profile in our mock data as the "current user".
  // In a real app, this would come from an authentication context.
  const currentUser = getProfileById('1'); 

  const [compatibility, setCompatibility] = useState<string | null>(null);
  const [redFlags, setRedFlags] = useState<string[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!currentUser || currentUser.id === profile.id) {
        setIsLoading(false);
        return;
    };

    async function getAIData() {
      setIsLoading(true);
      setError(null);
      try {
        const [compRes, flagRes] = await Promise.all([
          explainMatchCompatibility({
            profile1: JSON.stringify(currentUser),
            profile2: JSON.stringify(profile),
          }),
          identifyPotentialRedFlags({
            profile1Description: currentUser?.bio || '',
            profile2Description: profile.bio,
          }),
        ]);
        setCompatibility(compRes.explanation);
        setRedFlags(flagRes.redFlags);
      } catch (err) {
        console.error("AI analysis failed:", err);
        setError("Could not load AI analysis. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    }

    getAIData();
  }, [profile, currentUser]);

  const AICard = () => (
    <Card className="glassmorphic mt-8">
      <CardContent className="p-6">
        <h2 className="text-2xl font-bold mb-4 flex items-center text-gradient-primary">
          <Bot className="mr-3 h-7 w-7" />
          AI Compatibility Analysis
        </h2>
        <p className="text-muted-foreground mb-6">
          Comparing {profile.name}'s profile with yours ({currentUser?.name}).
        </p>

        <Accordion type="single" collapsible defaultValue="item-1">
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-lg font-semibold hover:no-underline">
              <div className="flex items-center"><HeartHandshake className="mr-2 h-5 w-5 text-green-400" /> Compatibility Report</div>
            </AccordionTrigger>
            <AccordionContent className="pt-4 text-base text-gray-300">
              {isLoading && <Skeleton className="w-full h-24" />}
              {!isLoading && compatibility && <p>{compatibility}</p>}
              {!isLoading && !compatibility && <p>No compatibility report available.</p>}
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                <div className="flex items-center"><Flag className="mr-2 h-5 w-5 text-red-400" /> Potential Red Flags</div>
            </AccordionTrigger>
            <AccordionContent className="pt-4 text-base text-gray-300">
              {isLoading && <Skeleton className="w-full h-16" />}
              {!isLoading && redFlags && redFlags.length > 0 ? (
                <ul className="space-y-3">
                  {redFlags.map((flag, index) => (
                    <li key={index} className="flex items-start">
                      <AlertCircle className="h-5 w-5 mr-3 mt-1 text-red-500 shrink-0" />
                      <span>{flag}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex items-center text-green-400">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  <span>No major red flags identified!</span>
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        {error && <p className="text-red-500 mt-4">{error}</p>}
      </CardContent>
    </Card>
  );

  return (
    <div className="container py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <Card className="glassmorphic">
            <div className="relative h-64 w-full">
              {image && (
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  data-ai-hint={image.imageHint}
                  fill
                  className="object-cover rounded-t-lg"
                />
              )}
            </div>
            <CardContent className="p-6">
              <h1 className="text-3xl font-bold text-white">{profile.name}, {profile.age}</h1>
              <div className="flex items-center gap-2 mt-2 text-muted-foreground">
                <University className="h-5 w-5 text-primary" />
                <span>{profile.university}</span>
              </div>
              <div className="flex items-center gap-2 mt-1 text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary" />
                <span>{profile.city}</span>
              </div>
              <Badge variant="secondary" className="mt-4">{profile.gender}</Badge>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2">
          <div className="space-y-6">
            <p className="text-lg text-gray-300 glassmorphic p-6 rounded-lg">{profile.bio}</p>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <InfoPill icon={DollarSign} label="Budget" value={`PKR ${profile.budget.toLocaleString()}`} />
              <InfoPill icon={Scale} label="Cleanliness" value={profile.cleanliness} />
              <InfoPill icon={BedDouble} label="Sleep" value={profile.sleepSchedule} />
              <InfoPill icon={Utensils} label="Food" value={profile.foodPreferences} />
              <InfoPill icon={BookOpen} label="Study Habits" value={profile.studyHabits} />
              <InfoPill icon={Phone} label="Contact" value={profile.contactNumber} />
            </div>
          </div>

          {currentUser && currentUser.id !== profile.id && <AICard />}
        </div>
      </div>
    </div>
  );
}
