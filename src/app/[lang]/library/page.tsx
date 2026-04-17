import { getDictionary } from "@/lib/dictionaries";
import LibraryGrid from "@/components/LibraryGrid";

export default async function LibraryPage(props: { params: Promise<{ lang: 'en' | 'el' }> }) {
  const params = await props.params;
  const dict = await getDictionary(params.lang);

  return (
    <main className="flex flex-col bg-white overflow-hidden pt-24 min-h-screen">
      <LibraryGrid lang={params.lang} dictionary={dict} />
    </main>
  );
}
