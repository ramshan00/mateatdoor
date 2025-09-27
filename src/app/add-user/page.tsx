import { AddUserForm } from '@/components/add-user-form';

export default function AddUserPage() {
  return (
    <div className="container max-w-2xl py-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl text-gradient-primary">
          Create Your Profile
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Tell us about yourself to find the perfect roommate.
        </p>
      </div>
      <AddUserForm />
    </div>
  );
}
