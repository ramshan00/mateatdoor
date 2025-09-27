'use client';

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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { Textarea } from './ui/textarea';
import { addProfile } from '@/lib/data';

const profileSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  age: z.coerce
    .number()
    .min(18, { message: 'You must be at least 18 years old.' })
    .max(99),
  gender: z.enum(['Male', 'Female', 'Other']),
  university: z.string().min(2, { message: 'University name is required.' }),
  city: z.string().min(2, { message: 'City is required.' }),
  budget: z.coerce
    .number()
    .min(5000, { message: 'Budget must be at least PKR 5,000.' }),
  cleanliness: z.enum(['Neat', 'Moderate', 'Messy']),
  sleepSchedule: z.enum(['Early Bird', 'Night Owl']),
  studyHabits: z.enum(['In Room', 'Library/Common Area', 'Varies']),
  foodPreferences: z.enum(['Vegetarian', 'Non-Vegetarian', 'Vegan', 'Anything']),
  contactNumber: z.string().regex(/^03\d{2}-\d{7}$/, {
    message: 'Phone number must be in the format 03XX-XXXXXXX.',
  }),
  bio: z.string().min(20, { message: 'Bio must be at least 20 characters.' }).max(200),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export function AddUserForm() {
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: '',
      age: 18,
      university: '',
      city: '',
      budget: 15000,
      bio: '',
    },
  });

  function onSubmit(data: ProfileFormValues) {
    const newProfile = addProfile({ ...data, imageId: `img${Math.floor(Math.random() * 10) + 1}` });
    
    toast({
      title: 'Profile Created!',
      description: 'Your profile has been successfully created.',
    });
    router.push(`/profiles/${newProfile.id}`);
  }

  const renderRadioGroup = (name: keyof ProfileFormValues, options: string[]) => (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem className="space-y-3">
          <FormLabel>{name.charAt(0).toUpperCase() + name.slice(1).replace(/([A-Z])/g, ' $1')}</FormLabel>
          <FormControl>
            <RadioGroup
              onValueChange={field.onChange}
              defaultValue={field.value as string}
              className="flex flex-col space-y-1"
            >
              {options.map((option) => (
                <FormItem key={option} className="flex items-center space-x-3 space-y-0">
                  <FormControl>
                    <RadioGroupItem value={option} />
                  </FormControl>
                  <FormLabel className="font-normal">{option}</FormLabel>
                </FormItem>
              ))}
            </RadioGroup>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 glassmorphic p-8 rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. Ahmed Khan" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="age"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Age</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="gender"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Gender</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger><SelectValue placeholder="Select your gender" /></SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
           <FormField
            control={form.control}
            name="contactNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Contact Number</FormLabel>
                <FormControl>
                  <Input placeholder="03XX-XXXXXXX" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="university"
            render={({ field }) => (
              <FormItem>
                <FormLabel>University</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. LUMS, NUST" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem>
                <FormLabel>City</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. Lahore" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="budget"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Monthly Budget (PKR)</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="bio"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Bio</FormLabel>
              <FormControl>
                <Textarea placeholder="Tell us a little bit about yourself, your lifestyle, and what you're looking for in a roommate." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {renderRadioGroup("cleanliness", ["Neat", "Moderate", "Messy"])}
            {renderRadioGroup("sleepSchedule", ["Early Bird", "Night Owl"])}
            {renderRadioGroup("studyHabits", ["In Room", "Library/Common Area", "Varies"])}
            {renderRadioGroup("foodPreferences", ["Vegetarian", "Non-Vegetarian", "Vegan", "Anything"])}
        </div>

        <Button type="submit" className="w-full button-glow text-lg py-6" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "Creating Profile..." : "Create Profile"}
        </Button>
      </form>
    </Form>
  );
}
