import React, { ReactElement } from "react";
import styled from "styled-components";
import { Link } from "gatsby";
import { useTranslation } from "react-i18next";
import { FiMail, FiMessageSquare, FiPhone } from "react-icons/fi";
import Layout from "../components/Layout";
import SEO from "../components/SEO";
import Content from "../components/Content";
import { domainRef } from "../i18n";

// Kontaktsiden: telefon, SMS og mail – ingen formular. Numre og mail hentes fra info.json,
// så de kun skal rettes ét sted (de bruges også i footeren).

const ContentContainer = styled(Content)`
  background: #fff;
  max-width: initial;
`;

const Article = styled.article`
  min-height: 100vh;
  padding: 100px 1rem 200px;
  box-sizing: border-box;
  max-width: 1100px;
  margin: 0 auto;
  color: var(--p);
  @media (min-width: 500px) {
    padding: 200px 2rem 200px;
  }
`;

const Heading = styled.h1`
  margin: 0;
  font-weight: 300;
  color: var(--primaryHeading);
  font-size: 9vw;
  text-align: center;
  @media (min-width: 500px) {
    text-align: left;
    font-size: 2.5rem;
  }
`;

const Lead = styled.p`
  font-size: 1.15rem;
  line-height: 1.6;
  max-width: 720px;
  margin: 1rem 0 0;
`;

const SubHeading = styled.h2`
  margin: 4rem 0 1.25rem;
  font-weight: 300;
  color: var(--primaryHeading);
  font-size: 1.6rem;
`;

const Topics = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 1rem;
  @media (min-width: 800px) {
    grid-template-columns: repeat(3, 1fr);
  }
  li {
    border-left: 4px solid var(--blue);
    padding: 0.25rem 0 0.25rem 1rem;
  }
  strong {
    display: block;
    color: var(--primaryHeading);
    margin-bottom: 0.25rem;
  }
`;

const Ways = styled.div`
  display: grid;
  gap: 1.5rem;
  @media (min-width: 800px) {
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  }
`;

const Way = styled.section`
  display: flex;
  flex-direction: column;
  border: 1px solid #e0e1e1;
  border-radius: 16px;
  padding: 1.75rem 1.5rem;
  h3 {
    margin: 1rem 0 0.5rem;
    color: var(--primaryHeading);
    font-size: 1.25rem;
  }
  p {
    margin: 0 0 1rem;
    line-height: 1.5;
  }
`;

const Icon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--blueGradient);
  color: #fff;
  font-size: 1.4rem;
`;

const Example = styled.p`
  background: #f4f7fb;
  border-radius: 10px;
  padding: 0.75rem 1rem;
  font-style: italic;
  span {
    display: block;
    font-style: normal;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--blue);
    margin-bottom: 0.25rem;
  }
`;

const Value = styled.p`
  margin-top: auto !important;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primaryHeading);
  word-break: break-word;
`;

// Samme udseende som components/Button, men et almindeligt <a>, fordi tel:/sms:/mailto: ikke er Gatsby-sider
const CtaLink = styled.a`
  background: var(--blueGradient);
  border-radius: 32px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 1rem 0;
  font-size: 1rem;
  font-weight: 700;
  width: 100%;
  color: #fff;
  text-decoration: none;
  text-align: center;
  transition: all 0.2s;
  &:hover {
    background: linear-gradient(0deg, rgba(26, 66, 255, 1) 0%, rgba(26, 132, 255, 1) 100%);
  }
  &:active {
    opacity: 0.75;
  }
`;

const FaqBox = styled.section`
  margin-top: 4rem;
  border-radius: 16px;
  background: #f4f7fb;
  padding: 2rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  h2 {
    margin: 0 0 0.5rem;
    font-weight: 300;
    color: var(--primaryHeading);
    font-size: 1.5rem;
  }
  p {
    margin: 0;
  }
  @media (min-width: 800px) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

const FaqLink = styled(Link)`
  flex-shrink: 0;
  border: 2px solid var(--blue);
  border-radius: 32px;
  padding: 0.85rem 1.5rem;
  color: var(--blue);
  font-weight: 700;
  text-decoration: none;
  text-align: center;
  &:hover {
    background: var(--blue);
    color: #fff;
  }
`;

const ResponseTime = styled.p`
  margin-top: 2rem;
  font-size: 0.95rem;
`;

type Topic = { title: string; text: string };

const Contact: React.FC = (): ReactElement => {
  const { t, i18n } = useTranslation("contact");
  const paymentOnWebsite: boolean = Object.values(domainRef).find(
    e => e.lang === i18n.language
  )?.paymentOnWebsite ?? true;
  const topics = (t("topics.items", { returnObjects: true }) as unknown) as Topic[];

  // SMS-kortet vises kun, når sproget selv har et SMS-nummer i info.json (ellers ville fallback vise det danske nummer,
  // fx på .se og .no, som har egne telefonnumre)
  const hasSms = Boolean(i18n.getResource(i18n.language, "info", "sms.value"));
  const ways = [
    { key: "phone", icon: <FiPhone />, href: `tel:${t("info:phone.value")}`, value: t("info:phone.content") },
    ...(hasSms
      ? [{ key: "sms", icon: <FiMessageSquare />, href: `sms:${t("info:sms.value")}`, value: t("info:sms.content") }]
      : []),
    { key: "mail", icon: <FiMail />, href: `mailto:${t("info:email")}`, value: t("info:email") },
  ];

  return (
    <>
      <SEO title={t("seoTitle")} description={t("seoDescription")} />
      <Layout headerProps={{ altHeader: !paymentOnWebsite }}>
        <ContentContainer>
          <Article>
            <Heading>{t("heading")}</Heading>
            <Lead>{t("lead")}</Lead>

            <SubHeading>{t("topics.heading")}</SubHeading>
            <Topics>
              {Array.isArray(topics) &&
                topics.map(topic => (
                  <li key={topic.title}>
                    <strong>{topic.title}</strong>
                    {topic.text}
                  </li>
                ))}
            </Topics>

            <SubHeading>{t("ways.heading")}</SubHeading>
            <Ways>
              {ways.map(way => (
                <Way key={way.key} aria-labelledby={`contact-${way.key}`}>
                  <Icon aria-hidden="true">{way.icon}</Icon>
                  <h3 id={`contact-${way.key}`}>{t(`ways.${way.key}.title`)}</h3>
                  <p>{t(`ways.${way.key}.text`)}</p>
                  <Example>
                    <span>{t("ways.example")}</span>
                    {t(`ways.${way.key}.example`)}
                  </Example>
                  <Value>{way.value}</Value>
                  <CtaLink href={way.href}>
                    {way.icon}
                    {t(`ways.${way.key}.button`)}
                  </CtaLink>
                </Way>
              ))}
            </Ways>

            <FaqBox aria-labelledby="contact-faq">
              <div>
                <h2 id="contact-faq">{t("faq.heading")}</h2>
                <p>{t("faq.text")}</p>
              </div>
              <FaqLink to="/faq">{t("faq.button")}</FaqLink>
            </FaqBox>

            <ResponseTime>{t("responseTime")}</ResponseTime>
          </Article>
        </ContentContainer>
      </Layout>
    </>
  );
};

export default Contact;
