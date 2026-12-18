import styled from "styled-components";
import { Link } from "gatsby";
import Content from "./Content";

// Fælles udseende for guide-sektionen (/guide/ og /guide/<slug>/). Samme stil som kontaktsiden.

export const ContentContainer = styled(Content)`
  background: #fff;
  max-width: initial;
`;

export const Article = styled.article`
  min-height: 100vh;
  padding: 100px 1rem 200px;
  box-sizing: border-box;
  max-width: 820px;
  margin: 0 auto;
  color: var(--p);
  line-height: 1.65;
  font-size: 1.05rem;
  @media (min-width: 500px) {
    padding: 200px 2rem 200px;
  }
  h2 {
    margin: 3rem 0 0.75rem;
    font-weight: 400;
    color: var(--primaryHeading);
    font-size: 1.55rem;
    line-height: 1.3;
  }
  h3 {
    margin: 1.5rem 0 0.25rem;
    color: var(--primaryHeading);
    font-size: 1.1rem;
  }
  p {
    margin: 0 0 1rem;
  }
  ul,
  ol {
    margin: 0 0 1rem;
    padding-left: 1.4rem;
  }
  li {
    margin-bottom: 0.35rem;
  }
`;

export const Crumbs = styled.nav`
  font-size: 0.9rem;
  margin-bottom: 1.25rem;
  a {
    color: var(--blue);
    text-decoration: none;
  }
`;

export const Heading = styled.h1`
  margin: 0;
  font-weight: 300;
  color: var(--primaryHeading);
  font-size: 8vw;
  line-height: 1.2;
  @media (min-width: 500px) {
    font-size: 2.4rem;
  }
`;

export const Lead = styled.p`
  font-size: 1.2rem;
  line-height: 1.6;
  margin: 1.25rem 0 0 !important;
`;

export const Box = styled.section`
  margin-top: 3.5rem;
  border-radius: 16px;
  background: #f4f7fb;
  padding: 1.75rem 1.5rem;
  h2 {
    margin-top: 0;
  }
`;

export const CtaLink = styled(Link)`
  background: var(--blueGradient);
  border-radius: 32px;
  display: inline-block;
  padding: 0.9rem 2rem;
  font-weight: 700;
  color: #fff;
  text-decoration: none;
  transition: all 0.2s;
  &:hover {
    background: linear-gradient(0deg, rgba(26, 66, 255, 1) 0%, rgba(26, 132, 255, 1) 100%);
  }
`;

export const Cards = styled.ul`
  list-style: none;
  padding: 0 !important;
  margin: 2.5rem 0 0 !important;
  display: grid;
  gap: 1.25rem;
  @media (min-width: 700px) {
    grid-template-columns: repeat(2, 1fr);
  }
  li {
    margin: 0;
  }
  a {
    display: block;
    height: 100%;
    box-sizing: border-box;
    border: 1px solid #e0e1e1;
    border-radius: 16px;
    padding: 1.4rem 1.25rem;
    text-decoration: none;
    color: var(--p);
    transition: border-color 0.2s;
    &:hover {
      border-color: var(--blue);
    }
  }
  strong {
    display: block;
    color: var(--primaryHeading);
    font-size: 1.1rem;
    margin-bottom: 0.4rem;
    line-height: 1.35;
  }
`;
