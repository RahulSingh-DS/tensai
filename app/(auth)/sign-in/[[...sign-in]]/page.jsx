import { SignIn } from '@clerk/nextjs';

const Page = () => {
  return (
    <div className="flex justify-center items-center h-screen bg-background">
      <SignIn />
    </div>
  );
};

export default Page;
