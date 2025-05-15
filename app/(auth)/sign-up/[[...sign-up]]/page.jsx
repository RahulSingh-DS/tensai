import { SignUp } from '@clerk/nextjs';

const Page = () => {
  return (
    <div className="flex justify-center items-center h-screen bg-background">
      <SignUp />
    </div>
  );
};

export default Page;
