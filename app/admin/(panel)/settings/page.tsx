import { getCms } from "@/lib/cms";
import { saveHero } from "@/app/admin/actions";
import { PageTitle, Field, TextArea, SaveButton } from "@/components/admin/ui";

export const dynamic = "force-dynamic";
export const metadata = { title: "Hero & Copy | Admin" };

export default async function SettingsPage() {
  const cms = await getCms();

  return (
    <div className="flex flex-col gap-12">
      <PageTitle
        title="Hero & copy."
        lede="The headline renders as two huge lines; the second line is italic. Keep the subtext under twenty words."
      />

      <section className="border border-charcoal/10 bg-ivory px-6 py-6">
        <h2 className="font-serif text-2xl font-light">Hero</h2>
        <form action={saveHero} className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          <Field label="Headline, first line" name="headline" defaultValue={cms.hero.headline} />
          <Field label="Headline, italic line" name="headlineItalic" defaultValue={cms.hero.headlineItalic} />
          <TextArea label="Subtext" name="subtext" defaultValue={cms.hero.subtext} rows={2} className="md:col-span-2" />
          <Field label="Poster image URL" name="posterImage" defaultValue={cms.hero.posterImage} className="md:col-span-2" />
          <Field label="Video path" name="videoSrc" defaultValue={cms.hero.videoSrc} className="md:col-span-2" />
          <div className="md:col-span-2">
            <SaveButton />
          </div>
        </form>
      </section>
    </div>
  );
}
