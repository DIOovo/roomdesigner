import Link from "next/link";
import { RoomGenerator } from "@/components/generator/room-generator";
import { absoluteUrl, publicPageMetadata } from "@/lib/seo";

const path = "/bathroom-design";
const description = "Redesign your bathroom from a photo with AI. Explore tile, vanity, and lighting ideas and see the changes in a five-second before-and-after video.";

export const metadata = publicPageMetadata({
  title: "AI Bathroom Design From a Photo | RoomFacelift",
  description,
  path,
});

const bathroomCases = [
  {
    name: "guest bathroom",
    title: "Japandi guest bathroom",
    src: "/samples/bathroom/guest-before.jpg",
    poster: "/samples/bathroom/guest-after.jpg",
    video: "/videos/bathroom-guest.mp4",
    details: "The tub, toilet, and back window stay in place. Light oak, a bronze faucet, and sand-colored floor tile warm up the room.",
  },
  {
    name: "apartment bathroom",
    title: "Modern apartment bathroom",
    src: "/samples/bathroom/apartment-before.jpg",
    poster: "/samples/bathroom/apartment-after.jpg",
    video: "/videos/bathroom-apartment.mp4",
    details: "The shower, frosted window, and toilet keep their positions. A floating walnut vanity and matte black shower frame sharpen the lines.",
  },
] as const;

const bathroomStyles = [
  ["Modern", "Floating vanities, clear shower glass, and large-format tile."],
  ["Scandinavian", "Light oak, off-white tile, and simple fixtures that keep a small room bright."],
  ["Japandi", "Warm wood, textured stone, and a restrained palette."],
  ["Luxury", "Veined marble, brushed brass, and lighting around the mirror."],
  ["Farmhouse", "Painted cabinetry, a wood vanity, and period-style fixtures."],
  ["Minimalist", "Integrated storage, simple hardware, and one continuous surface finish."],
  ["Coastal", "Soft blues, pale wood, and bright, natural finishes."],
  ["Industrial", "Matte black hardware, concrete-look tile, and visible metal details."],
] as const;

const bathroomFaqs = [
  {
    question: "How do I redesign my bathroom from a photo?",
    answer: "Upload a JPG or PNG of your bathroom, pick a style, and generate a five-second video of the redesign. Take the photo from a doorway or corner so it shows as much of the room as possible.",
  },
  {
    question: "Can I keep my current bathroom layout?",
    answer: "Choose Keep layout to ask the AI to preserve the camera angle, walls, windows, and major fixtures while exploring changes to finishes, lighting, and furnishings.",
  },
  {
    question: "Can I try the bathroom design generator for free?",
    answer: "You can explore the examples without signing in. Creating a video of your own bathroom requires an account and one purchased credit. The finished video is in HD without a watermark.",
  },
  {
    question: "Can I use the video to plan a renovation?",
    answer: "Use the video to show a designer or contractor what you have in mind. Confirm dimensions, clearances, and plumbing with your contractor before ordering materials or moving fixtures.",
  },
] as const;

export default function BathroomDesignPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": absoluteUrl(`${path}#faq`),
    mainEntity: bathroomFaqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section id="bathroom-generator" className="shell scroll-mt-24 py-8 lg:py-12">
        <div className="mb-8 max-w-4xl">
          <h1 className="text-[clamp(2.35rem,4.2vw,4.5rem)] leading-[.98]">AI Bathroom Design <span className="text-[var(--muted)]">From a Photo</span></h1>
          <p className="mt-4 max-w-2xl text-lg leading-7 text-[var(--muted)]">See how different tiles, a new vanity, or softer lighting would change your bathroom in a five-second before-and-after video.</p>
          <p className="mt-2 text-sm text-[var(--muted)]">Sign in and use one purchased credit to generate an HD video without a watermark. <Link href="#bathroom-examples" className="font-semibold text-[var(--accent)] underline underline-offset-4">See bathroom examples</Link>.</p>
        </div>
        <RoomGenerator surface="bathroom_design" fixedRoomType="Bathroom" samplePhotos={bathroomCases} />
      </section>

      <section id="bathroom-examples" className="shell scroll-mt-24 py-14 md:py-20" aria-labelledby="bathroom-examples-title">
        <h2 id="bathroom-examples-title" className="text-4xl md:text-5xl">Bathroom Makeovers Before &amp; After</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)]">Two AI design concepts, shown as short transitions between the original and redesigned views.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {bathroomCases.map((example) => (
            <figure key={example.title} className="surface overflow-hidden">
              <video src={example.video} poster={example.poster} controls muted playsInline preload="none" aria-label={example.title} className="block aspect-[3/2] w-full bg-[var(--surface-2)] object-cover" />
              <figcaption className="p-5">
                <h3 className="text-lg font-semibold">{example.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{example.details}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[color:var(--surface)]/35 py-14 md:py-20" aria-labelledby="bathroom-styles-title">
        <div className="shell">
          <h2 id="bathroom-styles-title" className="text-4xl md:text-5xl">Bathroom Design Ideas by Style</h2>
          <dl className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {bathroomStyles.map(([style, details]) => (
              <div key={style} className="border-t border-[var(--line)] pt-3">
                <dt className="font-semibold">{style}</dt>
                <dd className="mt-1 text-sm leading-6 text-[var(--muted)]">{details}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="shell grid gap-6 py-14 md:grid-cols-[.85fr_1.15fr] md:py-20">
        <h2 className="text-4xl md:text-5xl">Redesign a small bathroom</h2>
        <div className="max-w-2xl space-y-4 text-base leading-7 text-[var(--muted)]">
          <p>Use Keep layout to explore a finish update when the tub, toilet, and plumbing need to stay put. Take the photo from the doorway at chest height and include the floor, window, and visible fixtures so you have a consistent view to compare.</p>
          <p>Look at the vanity, tile, and lighting separately when you review the result. In the guest bathroom concept, warmer wood and softer lighting change the look around the existing tub and back window. The apartment concept uses a wall-mounted vanity to open up the floor visually while keeping the shower and toilet in the same positions.</p>
          <p>Check the original photo against the final frame to see whether the layout carried through. Before picking a floating vanity, ask your contractor to verify the existing drain location, wall support, and clearance at the door.</p>
        </div>
      </section>

      <section id="faq" className="border-t border-[var(--line)] bg-[color:var(--surface)]/35 py-14 md:py-20" aria-labelledby="bathroom-faq-title">
        <div className="shell grid gap-8 md:grid-cols-[.85fr_1.15fr]">
          <div>
            <h2 id="bathroom-faq-title" className="text-4xl md:text-5xl">Bathroom design FAQ</h2>
            <p className="mt-4 max-w-sm text-sm leading-6 text-[var(--muted)]">
              Check <Link href="/pricing" className="font-semibold text-[var(--accent)] underline underline-offset-4">video credits and plans</Link> or use the <Link href="/#generator" className="font-semibold text-[var(--accent)] underline underline-offset-4">AI room design generator</Link> for a different room.
            </p>
          </div>
          <div className="grid gap-3">
            {bathroomFaqs.map(({ question, answer }) => (
              <details key={question} className="group surface p-5 open:bg-[var(--surface-2)]">
                <summary className="focus-ring cursor-pointer rounded-sm font-semibold">{question}</summary>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
