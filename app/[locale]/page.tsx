import {
  CategoryMenu,
  Hero,
  Incentives,
  IntroducingSection,
  Newsletter,
  ProductShowcaseSection,
  ProductsSection,
} from "@/components";

export default function Home() {
  return (
    <>
      <Hero />
      <IntroducingSection />
      <Incentives />
      <ProductShowcaseSection type="new" />
      <CategoryMenu />
      <ProductsSection />
      <ProductShowcaseSection type="bestseller" />
      <ProductShowcaseSection type="sale" />
      <Newsletter />
    </>
  );
}
