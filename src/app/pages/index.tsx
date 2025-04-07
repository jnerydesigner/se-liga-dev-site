import { CardSection } from "@/components/card-section";
import { RecentPosts } from "@/components/card-three";

export function Home() {
  return (
    <>
      <CardSection />
      <RecentPosts heroTitle="Recent Posts" colorName="bg-[#8e44ad]" />
      <RecentPosts heroTitle="Categories" colorName="bg-[#e67e22]" />
    </>
  );
}
