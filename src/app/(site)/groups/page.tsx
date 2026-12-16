import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { ImageBlock } from "@/components/ImageBlock";
import { GroupForm } from "@/components/forms/GroupForm";
import { GROUP_TYPES } from "@/lib/groups";
import { whatsappUrl } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Group Stays & Retreats in Ahangama | The Lavish Haven",
  socialTitle: "Group Stays at The Lavish Haven",
  description: "Gather your people in Ahangama. Surf trips, yoga retreats, families and friends stay together around one pool. Send a group enquiry to our team.",
  path: "/groups",
});

const WHY = [
  { h: "One house, one pool", p: "Rooms and suites on two floors look onto the same courtyard, so your group stays close, with everyone a few steps from the water and each other." },
  { h: "A mix of room types", p: "King rooms for couples, family suites with two beds, a junior suite with a kitchenette for those who like to make their own, and a two-bedroom suite for a small household." },
  { h: "Surf and yoga on the doorstep", p: "Kabalana Beach is a short walk away, and yoga classes can be arranged at the house. Spa treatments are available on request." },
  { h: "Meals together", p: "Breakfast is complimentary and cooked to order, our all-day menu is coming soon, and the restaurant can bring your whole group together around one table." },
];

export default function GroupsPage() {
  const groupWhatsApp = whatsappUrl("Hello The Lavish Haven, I'm organising a group stay and would like to enquire.\n\nGroup type: \nEstimated guests: \nDates: \nRooms required: ");
  return (
    <>
      <Header overlay />
      <main id="main">
        <PageHero
          kicker="Groups & Events"
          title="Take the whole house"
          intro="Picture it: your people on every balcony, one pool in the middle, and long dinners under the lanterns that nobody wants to end. For a few days, the Haven can be your own private house by the sea."
          image={{ src: "/images/property/pool-evening.webp", alt: "The courtyard and pool in the blue hour, lit balconies on both floors" }}
        >
          <a href="#group-enquiry" className="btn-ivory">Send a group enquiry</a>
          <a href={groupWhatsApp} target="_blank" rel="noopener noreferrer" className="btn-outline-light">WhatsApp the team</a>
        </PageHero>

        <Section compact>
          <div className="rule flex flex-col gap-4 pt-6 text-[14.5px] sm:flex-row sm:items-baseline sm:gap-8">
            <p className="shrink-0 text-charcoal-mute">Made for</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {GROUP_TYPES.filter((t) => t !== "Other").map((t) => <li key={t} className="font-display text-[1.1rem] italic text-forest">{t}</li>)}
            </ul>
          </div>
        </Section>

        <Section>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="display-lg text-forest">Why groups choose the Haven</h2>
              <p className="lede mt-5 hidden md:block">Our rooms and suites gather around a single pool on Welhengoda Road, a natural home for a party that wants to be together, from morning swims to dinners that run late.</p>
            </div>
            <div className="rail-md rail-narrow grid gap-8 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
              {WHY.map((w) => (
                <div key={w.h} className="rule pt-5 max-md:rounded-[2px] max-md:border-0 max-md:bg-ivory-deep max-md:p-5">
                  <h3 className="display-sm text-forest">{w.h}</h3>
                  <p className="body mt-2">{w.p}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section tone="deep" compact>
          <div className="rail-md rail-photos grid gap-4 md:grid-cols-12">
            <ImageBlock src="/images/property/pool-daytime.webp" alt="The pool and balconies by day" aspect="aspect-[16/10]" sizes="(min-width: 768px) 66vw, 100vw" className="md:col-span-8" />
            <ImageBlock src="/images/property/lobby-lounge.webp" alt="Lounge seating in the lobby" aspect="aspect-[16/10] md:aspect-auto md:h-full" sizes="(min-width: 768px) 33vw, 100vw" className="md:col-span-4" />
            <ImageBlock src="/images/rooms/family-suite-balcony/two-beds-balcony.webp" alt="Family suite with two beds and a balcony" aspect="aspect-[4/3]" sizes="(min-width: 768px) 33vw, 100vw" className="md:col-span-4" />
            <ImageBlock src="/images/dining/restaurant-terrace.webp" alt="The open-air restaurant terrace" aspect="aspect-[4/3]" sizes="(min-width: 768px) 33vw, 100vw" className="md:col-span-4" />
            <ImageBlock src="/images/wellness/yoga-poolside.webp" alt="Yoga beside the pool" aspect="aspect-[4/3]" sizes="(min-width: 768px) 33vw, 100vw" className="md:col-span-4" />
          </div>
        </Section>

        <Section>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="display-lg text-forest">Kinds of group stay</h2>
            </div>
            <dl className="rail-md rail-narrow grid gap-7 lg:col-span-6 lg:col-start-7">
              {[
                ["Surf retreat", "Early starts at Kabalana, patio rooms for sandy feet, and a pool to wind down in after the last wave. Ask us about help arranging lessons or boards locally."],
                ["Wellness retreat", "Yoga classes at the house, spa treatments on request, quiet rooms around the garden and a restaurant that caters to your dietary needs."],
                ["Friends and family", "A mix of king rooms and family suites, so couples, children and grandparents each have their own space and one courtyard to share."],
                ["Organised group trip", "Tour groups, clubs and teams. Send us your numbers and dates and our team will propose a room plan and meal arrangements."],
              ].map(([k, v]) => (
                <div key={k} className="rule-soft pt-5 max-md:rounded-[2px] max-md:border-0 max-md:bg-ivory-deep max-md:p-5">
                  <dt className="display-sm text-forest">{k}</dt>
                  <dd className="body mt-2">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="small mt-12 max-w-[64ch] text-charcoal-mute">Capacity, exclusive use, meal arrangements and rates are confirmed by the hotel team for each enquiry and each set of dates.</p>
        </Section>

        <Section tone="deep" id="group-enquiry">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="display-lg text-forest">Group enquiry</h2>
              <p className="lede mt-5 hidden md:block">Tell us about your group and our team will come back to you with what the house can offer for your dates.</p>
              <p className="body mt-4">Prefer to talk it through? <a href={groupWhatsApp} target="_blank" rel="noopener noreferrer" className="textlink">WhatsApp the team</a> with your dates and numbers.</p>
              <div className="mt-8 hidden lg:block">
                <ImageBlock src="/images/property/aerial-green-roofs.webp" alt="Aerial view over the palms to the hotel's green roofs and pool" aspect="aspect-[4/5]" sizes="30vw" />
              </div>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <GroupForm />
            </div>
          </div>
        </Section>

        <Section compact>
          <p className="body max-w-[60ch]">Looking for a single room instead? <Link href="/book" className="textlink">Check availability and book</Link>.</p>
        </Section>
      </main>
    </>
  );
}
