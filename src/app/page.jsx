import Banner from "@/Component/Home/Banner";
import BookCategories from "@/Component/Home/Category";
import CTA from "@/Component/Home/CTA";
import FeaturedBooks from "@/Component/Home/FeaturedBooks";
import LibraryStats from "@/Component/Home/LibraryStats";
import Testimonials from "@/Component/Home/Testimonials";
import WhyChooseUs from "@/Component/Home/WhyChooseUs";

import Image from "next/image";

export default function Home() {
  return (
    <>
    
<Banner></Banner>
<FeaturedBooks></FeaturedBooks>
<WhyChooseUs></WhyChooseUs>
<BookCategories></BookCategories>
<LibraryStats></LibraryStats>
<Testimonials></Testimonials>
<CTA></CTA>
    </>
  );
}
