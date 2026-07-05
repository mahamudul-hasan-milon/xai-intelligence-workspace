import { Dashboard } from "@/components/sections/dashboard/Dashboard";
import { Hero } from "@/components/sections/hero/Hero";
import { Insight } from "@/components/sections/insight/Insight";
import { Signature } from "@/components/sections/signature/Signature";

export default function Home() {
  return (
    <>
      <Hero />
      <Insight />
      <Dashboard />
      <Signature />
    </>
  );
}
