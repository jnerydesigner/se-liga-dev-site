import { CardSection } from "@/components/card-section";
import { HeaderLogin } from "@/components/header-login";
import { RecentPosts } from "@/components/card-three";

export function Home() {
  return (
    <div className="w-full flex justify-center items-center bg-gray-100 flex-col">
      <HeaderLogin />
      <CardSection />
      <RecentPosts heroTitle="Recent Posts" colorName="bg-[#8e44ad]" />
      <RecentPosts heroTitle="Categories" colorName="bg-[#e67e22]" />
    </div>
  );
}
