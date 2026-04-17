import { getDictionary } from "@/lib/dictionaries";
import Hero from "@/components/Hero";
import ServicesGrid from "@/components/ServicesGrid";
import EmergencyBanner from "@/components/EmergencyBanner";
import DoctorProfile from "@/components/DoctorProfile";

export default async function Home(props: { params: Promise<{ lang: 'en' | 'el' }> }) {
  const params = await props.params;
  const dict = await getDictionary(params.lang);

  return (
    <main className="flex min-h-screen flex-col bg-white overflow-hidden">
      <Hero lang={params.lang} dictionary={dict} />
      <ServicesGrid dictionary={dict} />
      <EmergencyBanner dictionary={dict} />
      <DoctorProfile dictionary={dict} />
    </main>
  );
}
