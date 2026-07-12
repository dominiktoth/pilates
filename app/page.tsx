import { getCms } from "@/lib/cms";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/sections/Hero";
import { Mantra } from "@/components/sections/Mantra";
import { About } from "@/components/sections/About";
import { WhyUs } from "@/components/sections/WhyUs";
import { ClassTypes } from "@/components/sections/ClassTypes";
import { Instructors } from "@/components/sections/Instructors";
import { Schedule } from "@/components/sections/Schedule";
import { Events } from "@/components/sections/Events";
import { Membership } from "@/components/sections/Membership";
import { MembersOnly } from "@/components/sections/MembersOnly";
import { Booking } from "@/components/sections/Booking";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";

// Content is served from the database (with seed fallback), so the page
// renders per request; admin edits appear immediately via revalidatePath.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const cms = await getCms();

  return (
    <>
      <Header />
      <main>
        <Hero hero={cms.hero} />
        <Mantra mantra={cms.mantra} />
        <About about={cms.about} />
        <WhyUs whyUs={cms.whyUs} />
        <ClassTypes classTypes={cms.classTypes} />
        <Instructors instructors={cms.instructors} />
        <Schedule schedule={cms.schedule} />
        <Events events={cms.events} />
        <Membership membership={cms.membership} includes={cms.membershipIncludes} />
        <MembersOnly membersOnly={cms.membersOnly} videos={cms.memberVideos} />
        <Booking booking={cms.booking} />
        <Testimonials testimonials={cms.testimonials} />
        <Faq faqs={cms.faqs} />
        <Contact contact={cms.contact} />
      </main>
      <Footer footer={cms.footer} contact={cms.contact} />
    </>
  );
}
