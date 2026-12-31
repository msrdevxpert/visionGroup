import CareerDetails from "@/components/careers/CareerDetails";
import Banner from "@/components/shared/Banner";
import BrandSlider from "@/components/shared/BrandSlider";
import Navbar from "@/components/shared/Navbar";

export const dynamicParams = true;

// Generate static paths for SSG
// export async function generateStaticParams() {
//   const res = await fetch(
//     `${process.env.NEXT_PUBLIC_API_BASE_URL}/careers`
//   );
//   const careers = await res.json();

//   return careers.data.map((career: any) => ({
//     id: career.id.toString(),
//   }));
// }

const CareerDetailsPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return (
    <>
      <Navbar />
      <Banner title="Career Details" bgImage="CertificateDetailsBanner.jpg" />
      <CareerDetails careerId={id} />
      <BrandSlider />
    </>
  );
};

export default CareerDetailsPage;
