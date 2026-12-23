import React, { ReactElement } from "react";
import { Link } from "gatsby";
import { Helmet } from "react-helmet";
import Layout from "../components/Layout";
import SEO from "../components/SEO";
import { Article, Box, Cards, ContentContainer, Crumbs, CtaLink, Heading, Lead } from "../components/GuideStyles";
import { guideBySlug } from "../guides/guides";

// Én guide-side. Oprettes i gatsby-node.js for hver guide i src/guides/guides.ts.

const SITE = "https://subreader.dk";

type Props = { pageContext: { slug: string } };

const GuidePage: React.FC<Props> = ({ pageContext }): ReactElement | null => {
  const guide = guideBySlug(pageContext.slug);
  if (!guide) return null;
  const url = `${SITE}/guide/${guide.slug}/`;
  const related = guide.related.map(guideBySlug).filter(Boolean);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      description: guide.description,
      inLanguage: "da",
      mainEntityOfPage: url,
      publisher: { "@type": "Organization", name: "SubReader", url: SITE },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Guides", item: `${SITE}/guide/` },
        { "@type": "ListItem", position: 2, name: guide.title, item: url },
      ],
    },
  ];

  return (
    <>
      <SEO title={guide.seoTitle || guide.title} titleTemplate="%s | SubReader" description={guide.description} lang="da" />
      <Helmet>
        <link rel="canonical" href={url} />
        <meta property="og:url" content={url} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <Layout>
        <ContentContainer>
          <Article>
            <Crumbs aria-label="Brødkrummer">
              <Link to="/guide/">Guides</Link>
            </Crumbs>
            <Heading>{guide.title}</Heading>
            <Lead>{guide.lead}</Lead>

            {guide.sections.map((s) => (
              <section key={s.heading}>
                <h2>{s.heading}</h2>
                {s.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {s.list && (
                  <ul>
                    {s.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {guide.faq.length > 0 && (
              <section>
                <h2>Spørgsmål og svar</h2>
                {guide.faq.map((f) => (
                  <div key={f.q}>
                    <h3>{f.q}</h3>
                    <p>{f.a}</p>
                  </div>
                ))}
              </section>
            )}

            <Box>
              <h2>Prøv oplæste undertekster</h2>
              <p>Hent SubReader på din telefon, og få underteksterne læst op på film og serier. Ingen binding.</p>
              <CtaLink to="/subscription/monthly">Prøv SubReader gratis</CtaLink>
            </Box>

            {related.length > 0 && (
              <section>
                <h2>Læs også</h2>
                <Cards>
                  {related.map((g) => (
                    <li key={g!.slug}>
                      <Link to={`/guide/${g!.slug}/`}>
                        <strong>{g!.title}</strong>
                        {g!.teaser}
                      </Link>
                    </li>
                  ))}
                </Cards>
              </section>
            )}
          </Article>
        </ContentContainer>
      </Layout>
    </>
  );
};

export default GuidePage;
