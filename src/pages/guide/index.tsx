import React, { ReactElement } from "react";
import { Link } from "gatsby";
import { Helmet } from "react-helmet";
import Layout from "../../components/Layout";
import SEO from "../../components/SEO";
import { Article, Cards, ContentContainer, Heading, Lead } from "../../components/GuideStyles";
import { guides } from "../../guides/guides";

// Oversigt over guides (/guide/). Indholdet ligger i src/guides/guides.ts.

const GuideIndex: React.FC = (): ReactElement => (
  <>
    <SEO
      title="Guides om oplæste undertekster"
      description="Guides om oplæsning af undertekster: for ordblinde, svagsynede, ældre og børn – på streamingtjenester, i skolen og i biografen."
      lang="da"
    />
    <Helmet>
      <link rel="canonical" href="https://www.subreader.dk/guide/" />
    </Helmet>
    <Layout>
      <ContentContainer>
        <Article>
          <Heading>Guides om oplæste undertekster</Heading>
          <Lead>
            Her finder du svar på, hvordan du får underteksterne læst op, og hvem det hjælper – derhjemme, i skolen og i
            biografen.
          </Lead>
          <Cards>
            {guides.map((g) => (
              <li key={g.slug}>
                <Link to={`/guide/${g.slug}/`}>
                  <strong>{g.title}</strong>
                  {g.teaser}
                </Link>
              </li>
            ))}
          </Cards>
        </Article>
      </ContentContainer>
    </Layout>
  </>
);

export default GuideIndex;
