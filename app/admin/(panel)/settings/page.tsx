import { getCms } from "@/lib/cms";
import { saveHero } from "@/app/admin/actions";
import { PageTitle, Field, TextArea, SaveButton, ImageField } from "@/components/admin/ui";

export const dynamic = "force-dynamic";
export const metadata = { title: "Főoldal | Admin" };

export default async function SettingsPage() {
  const cms = await getCms();

  return (
    <div className="flex flex-col gap-12">
      <PageTitle
        title="Főoldal."
        lede="A főcím két nagy sorban jelenik meg; a második sor dőlt. A leírást tartsd húsz szó alatt."
      />

      <section className="border border-charcoal/10 bg-ivory px-6 py-6">
        <h2 className="font-serif text-2xl font-light">Hero</h2>
        <form action={saveHero} className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          <Field label="Főcím, első sor" name="headline" defaultValue={cms.hero.headline} />
          <Field label="Főcím, dőlt sor" name="headlineItalic" defaultValue={cms.hero.headlineItalic} />
          <TextArea label="Leírás" name="subtext" defaultValue={cms.hero.subtext} rows={2} className="md:col-span-2" />
          <ImageField label="Előnézeti kép (amíg a videó betölt)" name="posterImage" defaultValue={cms.hero.posterImage} className="md:col-span-2" />
          <Field label="Videó elérési út" name="videoSrc" defaultValue={cms.hero.videoSrc} className="md:col-span-2" />
          <div className="md:col-span-2">
            <SaveButton>Mentés</SaveButton>
          </div>
        </form>
      </section>

    </div>
  );
}
