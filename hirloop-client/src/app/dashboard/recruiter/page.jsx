"use client";

import { StateCard } from "@/components/dashboard/StateCard";
import { useSession } from "@/lib/auth-client";

const RecruiterDashboardHomePage = () => {
  const { data: session, isPending } = useSession();
  if (isPending) {
    return <div>Loading.....</div>;
  }

  const user = session?.user;
  return (
    <div>
      <h2 className="text-2xl font-bold">Welcome back,{user?.name}</h2>
      <StateCard />
    </div>
  );
};

export default RecruiterDashboardHomePage;
