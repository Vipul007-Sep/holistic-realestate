import type { Metadata } from "next";
import { PageHeader, SectionHead } from "@/components/site";
import { ButtonLink, Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Holistic Real Estate | Property Consultants in Gurgaon & Sohna",
  description: "Holistic Real Estate is a property consultancy in Gurgaon and Sohna, founded in 2022 by Harshit Sharma. Transparent dealing, local market knowledge and personalised assistance.",
  alternates: { canonical: "/about" },
};

const services = [
  "Residential Property Buying & Selling",
  "Commercial Property Buying & Selling",
  "Real Estate Investment Consultation",
  "New Launch Projects",
  "Upcoming Projects",
];

const reasons = [
  "Transparent Property Dealing",
  "Strong Local Market Knowledge",
  "Personalised Property Assistance",
  "10 Years of Real Estate Experience",
  "Complete Property Guidance",
];

const stats = [
  ["2022", "Established", "Our journey began"],
  ["10+", "Years of Experience", "Founder's industry experience"],
  ["300+", "Clients Served", "Across property requirements"],
  ["2", "Key Markets", "Gurgaon & Sohna"],
];

const copy = "mx-auto mt-5 max-w-[68ch] text-[17px] leading-8 text-muted";

export default function About() {
  return (
    <>
      <PageHeader
        bg="about"
        eyebrow="About us"
        title="Your Trusted Real Estate Partner in Gurgaon & Sohna"
        intro="Finding the right property is about more than choosing a location. It's about making a decision that fits your needs, plans and future goals. At Holistic Real Estate, we help individuals and investors explore the right residential and commercial property opportunities in Gurgaon and Sohna through transparent dealing, local market knowledge and personalised assistance."
      >
        <div className="hl-up hl-d3 mt-8 flex flex-wrap gap-4">
          <ButtonLink href="/projects" variant="gold">Explore Properties</ButtonLink>
          <ButtonLink href="/contact" variant="outlineLight">Contact Us</ButtonLink>
        </div>
      </PageHeader>

      <Container className="py-20">
        <SectionHead eyebrow="Who we are" title="About Holistic Real Estate" />
        <div className="text-center">
          <p className={copy}>Established in 2022, Holistic Real Estate is a property consultancy dedicated to helping people make informed real estate decisions in Gurgaon and Sohna. Founded and led by Harshit Sharma, who brings 10 years of experience in the real estate industry, the company focuses on providing reliable property assistance with a clear and customer-oriented approach.</p>
          <p className={copy}>We deal in a wide range of residential and commercial properties, with particular expertise in residential real estate. From apartments, independent floors and plots to villas, commercial spaces and investment opportunities, we help clients explore properties that match their requirements and budget.</p>
          <p className={copy}>With transparent dealing and a strong understanding of the local property market, our aim is to make every property-related decision simpler, clearer and more convenient. Having worked with over 300 clients, we continue to build relationships through genuine guidance and a commitment to doing business the right way.</p>
          <p className={`${copy} text-[15px]`}>Holistic Real Estate is a channel partner. We introduce buyers to projects by independent developers, who remain the seller.</p>
        </div>
      </Container>

      <section className="bg-ivory-2 py-20">
        <Container>
          <SectionHead eyebrow="Our services" title="Real Estate Services Designed Around Your Needs">Whether you are planning to buy your first home, sell an existing property, find a rental space or explore investment opportunities, Holistic Real Estate provides assistance at every stage.</SectionHead>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {services.map((s, i) => (
              <li key={s} className="border border-line bg-paper p-6 text-center">
                <p className="font-display text-4xl italic leading-none text-gold-ink">{i + 1}.</p>
                <h3 className="mt-3 text-[22px] leading-tight">{s}</h3>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <Container className="py-20">
        <SectionHead eyebrow="Why us" title="Why Choose Holistic Real Estate?">Choosing the right property requires proper understanding of the market, clear information and the right guidance. At Holistic Real Estate, we focus on making the property journey more straightforward by keeping our clients&apos; requirements at the centre of every discussion.</SectionHead>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {reasons.map((r, i) => (
            <li key={r} className="border-t border-emerald pt-4 text-center">
              <p className="font-display text-3xl italic leading-none text-gold-ink">{i + 1}.</p>
              <h3 className="mt-3 text-[20px] leading-snug">{r}</h3>
            </li>
          ))}
        </ol>
      </Container>

      <section className="bg-emerald py-20 text-ivory">
        <Container>
          <SectionHead light eyebrow="Our journey" title="Building Relationships Through Real Estate">Our growth is driven by the relationships we build and the trust clients place in our work. Every interaction gives us an opportunity to understand different property requirements and provide meaningful assistance.</SectionHead>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map(([n, t, d]) => (
              <li key={t} className="border border-gold/30 bg-ivory/[0.03] p-8 text-center">
                <p className="font-display text-6xl leading-none text-gold">{n}</p>
                <h3 className="mt-4 text-[22px] leading-tight">{t}</h3>
                <p className="mt-2 text-[15px] text-ivory/75">{d}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Container className="py-20">
        <SectionHead eyebrow="Our founder" title="Meet the Founder – Harshit Sharma" />
        <div className="text-center">
          <p className={copy}>Holistic Real Estate was founded by Harshit Sharma, a real estate professional with 10 years of industry experience. His understanding of the property market and focus on transparent business practices have helped shape the company&apos;s approach towards serving clients.</p>
          <p className={copy}>With a clear focus on genuine dealings and strong client relationships, he aims to make property-related decisions more informed and convenient. Under his leadership, Holistic Real Estate continues to work towards expanding its presence in Gurgaon and Sohna while maintaining the values on which the company was established.</p>
        </div>
      </Container>

      <section className="bg-ivory-2 py-20">
        <Container>
          <SectionHead eyebrow="Our vision" title="Growing Through Trust and Genuine Work">At Holistic Real Estate, our vision is simple: to grow as a trusted name in the real estate industry through genuine work, transparent dealings and meaningful client relationships.</SectionHead>
          <div className="text-center"><ButtonLink href="/contact">Contact us</ButtonLink></div>
        </Container>
      </section>
    </>
  );
}
