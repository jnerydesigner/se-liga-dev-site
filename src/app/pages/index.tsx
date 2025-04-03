import { CardSection } from "@/components/card-section";
import { HeaderLogin } from "@/components/header-login";
import { RecentPosts } from "@/components/card-three";

export function Home() {
  return (
    <>
      <HeaderLogin />
      <CardSection />
      <RecentPosts heroTitle="Recent Posts" colorName="bg-[#8e44ad]" />
      <RecentPosts heroTitle="Categories" colorName="bg-[#e67e22]" />
    </>
  );
}
