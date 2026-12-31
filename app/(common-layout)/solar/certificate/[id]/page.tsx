import Details from "@/components/certificate/Details";
import Banner from "@/components/shared/Banner";
import BrandSlider from "@/components/shared/BrandSlider";
import Navbar from "@/components/home2/Navbar";

// ⭐ Generate static paths for export
export async function generateStaticParams() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/certificates`,
      { cache: "no-store" }
    );

    const data = await res.json();

    if (!data?.data || !Array.isArray(data.data)) {
      return [];
    }

    return data.data.map((item: any) => ({
      id: item.id.toString(),
    }));
  } catch (err) {
    return [];
  }
}

// ⭐ Page receives params (NO "use client")
export default async function CertificationDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <>
      <Navbar />
      <Banner
        title="Certification Details"
        bgImage="CertificateDetailsBanner.jpg"
      />

      <Details certificateId={id} />

      <BrandSlider />
    </>
  );
}
