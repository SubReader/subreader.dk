import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Link } from "gatsby";
import { useTranslation } from "react-i18next";
import {
  applyConsent,
  getConsent,
  setConsent,
  OPEN_SETTINGS_EVENT,
} from "../../consent";

// Cookie-banner (7/12-2026). Vises, indtil brugeren har valgt, og kan åbnes igen
// fra "Cookie-indstillinger" i footeren. "Kun nødvendige" er lige så synlig som "Accepter".

const Banner = styled.div`
  position: fixed;
  left: 1rem;
  right: 1rem;
  bottom: 1rem;
  z-index: 1000;
  max-width: 640px;
  margin: 0 auto;
  background: var(--altBg);
  color: var(--primaryHeading);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(9, 18, 34, 0.35);
  padding: 1.25rem 1.5rem;
  box-sizing: border-box;
  font-size: 0.9375rem;
  line-height: 1.45;

  h2 {
    margin: 0 0 0.5rem;
    font-size: 1.0625rem;
    color: var(--primaryHeading);
  }
  p {
    margin: 0 0 1rem;
    color: var(--p);
  }
  a {
    color: var(--blue);
  }
`;

const Buttons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

const Choice = styled.button<{ $primary?: boolean }>`
  flex: 1 1 180px;
  border-radius: 32px;
  padding: 0.85rem 1rem;
  font-size: 0.9375rem;
  font-weight: 700;
  cursor: pointer;
  border: 2px solid #1b66f9;
  background: ${(p) =>
    p.$primary ? "linear-gradient(180deg, #419ffb 0%, #1b66f9 100%)" : "#fff"};
  color: ${(p) => (p.$primary ? "#fff" : "#1b66f9")};
  &:active {
    opacity: 0.75;
  }
`;

const CookieBanner: React.FC = () => {
  const { t } = useTranslation("cookie");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const current = getConsent();
    if (current) applyConsent(current);
    else setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, reopen);
  }, []);

  if (!open) return null;

  const choose = (v: "all" | "necessary") => {
    setConsent(v);
    setOpen(false);
  };

  return (
    <Banner role="dialog" aria-live="polite" aria-labelledby="sr-cookie-title">
      <h2 id="sr-cookie-title">{t("title")}</h2>
      <p>
        {t("text")} <Link to="/privacy">{t("privacyLink")}</Link>
      </p>
      <Buttons>
        <Choice type="button" onClick={() => choose("necessary")}>
          {t("necessary")}
        </Choice>
        <Choice type="button" $primary onClick={() => choose("all")}>
          {t("accept")}
        </Choice>
      </Buttons>
    </Banner>
  );
};

export default CookieBanner;
