import { getCms } from "@/lib/cms";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/sections/Hero";
import { Mantra } from "@/components/sections/Mantra";
import { About } from "@/components/sections/About";
import { ClassTypes } from "@/components/sections/ClassTypes";
import { Instructors } from "@/components/sections/Instructors";
import { Events } from "@/components/sections/Events";
import { MembersOnly } from "@/components/sections/MembersOnly";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";

// A tartalom adatbázisból jön (seed-fallbackkel), ezért az oldal
// kérésenként renderel; az admin módosításai azonnal megjelennek.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const cms = await getCms();

  // A csak tagoknak szóló események a tagsági oldalon jelennek meg.
  const publicEvents = cms.events.filter((e) => !e.membersOnly);

  return (
    <>
      <Header bookingUrl={cms.motibro?.url} />
      <main>
        <Hero hero={cms.hero} bookingUrl={cms.motibro?.url} />
        <Mantra mantra={cms.mantra} />
        <About about={cms.about} />
        <ClassTypes classTypes={cms.classTypes} />
        <Instructors instructors={cms.instructors} />
        <Events events={publicEvents} />
        <MembersOnly membersOnly={cms.membersOnly} videos={cms.memberVideos} />
        <Faq faqs={cms.faqs} />
        <Contact contact={cms.contact} />
      </main>
      <Footer footer={cms.footer} contact={cms.contact} />
    </>
  );
}
