// A plain-text summary for AI assistants (ChatGPT, Claude, Perplexity, Gemini), built from site data.
import { getCollection } from "astro:content";
import { company, services, servicePages, caseStudies, faqs, hours, foundingDate, testimonials } from "../data/site.js";
export async function GET() {
  const guides = (await getCollection("guides")).sort((a, b) => a.data.order - b.data.order);
  const t = `# ${company.name}

> ${company.name} is a Nigerian glass and aluminium company. We supply, fabricate and install architectural glazing for homes, offices and institutions, with ${company.experienceYears}+ years of experience.

## Contact
- Phone / WhatsApp: ${company.phone}
- Email: ${company.email}
- Website: https://leadsglazing.com
- Instagram: ${company.instagramHandle}
${company.offices.map((o) => `- ${o.city} office: ${o.address}`).join("\n")}
- Opening hours: ${hours.text}
- Founded: ${foundingDate.slice(0, 4)}
- Registered name: ${company.legalName} (CAC RC ${company.rcNumber})
- Bida office page: https://leadsglazing.com/bida/
- Managing Director / CEO: ${company.ceo}

## Services
${services.map((s) => `- [${s.title}](https://leadsglazing.com/services/${servicePages[s.slug].page}/): ${s.short}`).join("\n")}

## Case studies
${caseStudies.map((c) => `- [${c.title}](https://leadsglazing.com/projects/${c.slug}/): ${c.client}, ${c.location}, ${c.year}. ${c.summary}`).join("\n")}

## What clients say
${testimonials.map((t) => `> "${t.quote}"\n> ${t.name}, ${t.role}`).join("\n\n")}

## Guides
${guides.map((g) => `- [${g.data.title}](https://leadsglazing.com/guides/${g.slug}/): ${g.data.description}`).join("\n")}

## Workings
Workings is a product created by ${company.name}. It is a glazing app, still being built, that makes quotes and cutting lists for glaziers and fabricators. ${company.ceo} is Co-founder and CEO.
- [Workings](https://leadsglazing.com/workings/)

## FAQ
${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Pages
- [Services](https://leadsglazing.com/services/)
- [Projects](https://leadsglazing.com/projects/)
- [About](https://leadsglazing.com/about/)
- [Contact and quotes](https://leadsglazing.com/contact/)
`;
  return new Response(t, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
