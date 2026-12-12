import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Link } from "gatsby";
import Layout from "../components/Layout";
import SEO from "../components/SEO";
import Content from "../components/Content";

// Spørgeskema til Facebook-opslag: "Hvad savner du fra SubReader?" (12/12-2026).
// Svarene modtages med Netlify Forms (formularen "survey2026"), ligesom på /tak.
// Formularen er en del af den statiske HTML, så Netlify finder alle felter ved deploy.
// Link med ?fra=facebook gemmer, hvor svaret kom fra.

const SAVNER = [
  "Flere film",
  "Flere serier",
  "At nye titler kommer hurtigere",
  "At appen er mere stabil",
  "At appen er nemmere at bruge",
  "Bedre oplæsning og stemmer",
  "Andet",
];

const TJENESTER = [
  "Netflix",
  "Viaplay",
  "Disney+",
  "HBO Max",
  "TV 2 Play",
  "DRTV",
  "I biografen",
  "Andet",
];

const BRUGER = ["Ja", "Jeg har brugt det før", "Nej, ikke endnu"];

const MAKS_SAVNER = 2;

const STJERNER = [
  "Meget utilfreds",
  "Utilfreds",
  "Hverken eller",
  "Tilfreds",
  "Meget tilfreds",
];

const ContentContainer = styled(Content)`
  background: #fff;
  max-width: initial;
`;

const Article = styled.article`
  min-height: 80vh;
  padding: 140px 1rem 120px;
  box-sizing: border-box;
  max-width: 680px;
  margin: 0 auto;
  color: var(--p);
  font-size: 1.1rem;
  line-height: 1.6;
  @media (min-width: 500px) {
    padding: 190px 2rem 160px;
  }
`;

const Heading = styled.h1`
  margin: 0 0 1rem;
  font-weight: 300;
  color: var(--primaryHeading);
  font-size: 2rem;
  line-height: 1.25;
`;

const Gruppe = styled.fieldset`
  border: 0;
  padding: 0;
  margin: 2.5rem 0 0;
  min-width: 0;
`;

const Titel = styled.legend`
  padding: 0;
  font-weight: 700;
  font-size: 1.2rem;
  color: var(--primaryHeading);
`;

const FeltTitel = styled.label`
  display: block;
  font-weight: 700;
  font-size: 1.2rem;
  color: var(--primaryHeading);
`;

const Hint = styled.p`
  margin: 0.2rem 0 0.8rem;
  font-size: 1rem;
`;

const Valg = styled.div`
  display: grid;
  gap: 0.6rem;
  @media (min-width: 500px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const Mulighed = styled.label`
  display: flex;
  align-items: center;
  gap: 0.7rem;
  min-height: 52px;
  box-sizing: border-box;
  padding: 0.6rem 1rem;
  border: 1px solid #d6dce6;
  border-radius: 10px;
  cursor: pointer;
  &:has(input:checked) {
    border-color: var(--blue);
    background: #eef5ff;
  }
  &:has(input:focus-visible) {
    outline: 3px solid #9cc3ff;
  }
  &:has(input:disabled) {
    opacity: 0.5;
    cursor: default;
  }
  input {
    width: 20px;
    height: 20px;
    margin: 0;
    flex: none;
    accent-color: var(--blue);
  }
`;

const StjerneRaekke = styled.div`
  display: flex;
  gap: 0.2rem;
`;

const Stjerne = styled.label<{ $fyldt: boolean }>`
  position: relative;
  width: 54px;
  height: 54px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.8rem;
  line-height: 1;
  cursor: pointer;
  border-radius: 10px;
  color: ${p => (p.$fyldt ? "#f5a623" : "#c3cad6")};
  &:has(input:focus-visible) {
    outline: 3px solid #9cc3ff;
  }
  input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }
`;

const Felt = styled.input`
  display: block;
  width: 100%;
  min-height: 52px;
  box-sizing: border-box;
  border: 1px solid #d6dce6;
  border-radius: 10px;
  padding: 0.6rem 1rem;
  font: inherit;
  margin-top: 0.6rem;
  &[hidden] {
    display: none;
  }
`;

const Knap = styled.button`
  margin-top: 2.5rem;
  background: var(--blue);
  color: #fff;
  border: 0;
  border-radius: 999px;
  min-height: 52px;
  padding: 0.8rem 2.2rem;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  &:disabled {
    opacity: 0.6;
    cursor: default;
  }
`;

const Fejl = styled.p`
  color: #b3261e;
  font-weight: 700;
`;

const Skjult = styled.p`
  display: none;
`;

const SurveyPage: React.FC = () => {
  const [savner, setSavner] = useState<string[]>([]);
  const [tjenester, setTjenester] = useState<string[]>([]);
  const [stjerner, setStjerner] = useState(0);
  const [kilde, setKilde] = useState("");
  const [status, setStatus] = useState<
    "" | "mangler" | "sender" | "sendt" | "fejl"
  >("");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setKilde((p.get("fra") || "").replace(/[^a-z0-9-]/gi, "").slice(0, 30));
  }, []);

  const skift = (liste: string[], v: string) =>
    liste.includes(v) ? liste.filter(x => x !== v) : [...liste, v];

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (savner.length === 0) {
      setStatus("mangler");
      document.getElementById("savner")?.scrollIntoView({ block: "center" });
      return;
    }
    const felter = new FormData(e.currentTarget);
    const body = new URLSearchParams();
    // Flere kryds i samme spørgsmål samles i ét felt, så regnearket er let at læse.
    Array.from(new Set(Array.from(felter.keys()))).forEach(navn =>
      body.set(navn, felter.getAll(navn).map(String).join(", "))
    );
    setStatus("sender");
    try {
      const r = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      setStatus(r.ok ? "sendt" : "fejl");
      if (r.ok) window.scrollTo(0, 0);
    } catch {
      setStatus("fejl");
    }
  };

  return (
    <Layout>
      <SEO
        lang="da"
        title="Hvad savner du fra SubReader?"
        description="Seks hurtige spørgsmål. Dit svar hjælper os med at gøre SubReader bedre."
      />
      <ContentContainer>
        <Article>
          {status === "sendt" ? (
            <div role="status">
              <Heading>Tak for dit svar! 🎅</Heading>
              <p>Det hjælper os med at vælge, hvad vi skal tage fat på først.</p>
              <p>Rigtig glædelig jul fra os alle på SubReader.</p>
            </div>
          ) : (
            <>
              <Heading>Hvad savner du fra SubReader? 🎄</Heading>
              <p>
                Vi har fået fornyet kræfter og vil gerne gøre SubReader bedre for
                dig. Seks hurtige spørgsmål, under et minut.
              </p>
              <form
                name="survey2026"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={send}
              >
                <input type="hidden" name="form-name" value="survey2026" />
                <input type="hidden" name="kilde" value={kilde} />
                <Skjult>
                  <label>
                    Udfyld ikke dette felt: <input name="bot-field" />
                  </label>
                </Skjult>

                <Gruppe>
                  <Titel>1. Hvor tilfreds er du med SubReader?</Titel>
                  <Hint>
                    Giv 1 til 5 stjerner. Har du ikke prøvet SubReader, så spring
                    over.
                  </Hint>
                  <StjerneRaekke>
                    {STJERNER.map((tekst, i) => (
                      <Stjerne key={tekst} $fyldt={i < stjerner}>
                        <input
                          type="radio"
                          name="stjerner"
                          value={i + 1}
                          checked={stjerner === i + 1}
                          onChange={() => setStjerner(i + 1)}
                          aria-label={`${i + 1} ud af 5: ${tekst}`}
                        />
                        <span aria-hidden="true">★</span>
                      </Stjerne>
                    ))}
                  </StjerneRaekke>
                  {stjerner > 0 && (
                    <Hint>
                      {stjerner} ud af 5: {STJERNER[stjerner - 1]}
                    </Hint>
                  )}
                </Gruppe>

                <Gruppe id="savner">
                  <Titel>2. Hvad savner du mest?</Titel>
                  <Hint>Vælg op til {MAKS_SAVNER}.</Hint>
                  <Valg>
                    {SAVNER.map(v => (
                      <Mulighed key={v}>
                        <input
                          type="checkbox"
                          name="savner"
                          value={v}
                          checked={savner.includes(v)}
                          disabled={
                            !savner.includes(v) && savner.length >= MAKS_SAVNER
                          }
                          onChange={() => {
                            setSavner(skift(savner, v));
                            if (status === "mangler") setStatus("");
                          }}
                        />
                        {v}
                      </Mulighed>
                    ))}
                  </Valg>
                  <Felt
                    name="savner-andet"
                    aria-label="Hvad savner du ellers?"
                    placeholder="Skriv hvad du savner"
                    maxLength={300}
                    hidden={!savner.includes("Andet")}
                  />
                  {status === "mangler" && (
                    <Fejl role="alert">Vælg mindst én ting, du savner.</Fejl>
                  )}
                </Gruppe>

                <Gruppe>
                  <Titel>3. Hvor ser du mest film og serier?</Titel>
                  <Hint>Vælg gerne flere.</Hint>
                  <Valg>
                    {TJENESTER.map(v => (
                      <Mulighed key={v}>
                        <input
                          type="checkbox"
                          name="tjenester"
                          value={v}
                          checked={tjenester.includes(v)}
                          onChange={() => setTjenester(skift(tjenester, v))}
                        />
                        {v}
                      </Mulighed>
                    ))}
                  </Valg>
                  <Felt
                    name="tjenester-andet"
                    aria-label="Hvor ser du ellers film og serier?"
                    placeholder="Skriv hvor"
                    maxLength={100}
                    hidden={!tjenester.includes("Andet")}
                  />
                </Gruppe>

                <Gruppe as="div">
                  <FeltTitel htmlFor="titel">
                    4. Hvilken film eller serie savner du med SubReader?
                  </FeltTitel>
                  <Felt id="titel" name="titel" maxLength={300} />
                </Gruppe>

                <Gruppe>
                  <Titel>5. Bruger du SubReader i dag?</Titel>
                  <Hint>Vælg én.</Hint>
                  <Valg>
                    {BRUGER.map(v => (
                      <Mulighed key={v}>
                        <input type="radio" name="bruger" value={v} />
                        {v}
                      </Mulighed>
                    ))}
                  </Valg>
                </Gruppe>

                <Gruppe as="div">
                  <FeltTitel htmlFor="email">
                    6. Må vi skrive til dig om dit svar?
                  </FeltTitel>
                  <Hint>
                    Det er frivilligt. Vi bruger kun din mail til at svare dig.{" "}
                    <Link to="/privacy">Læs om dine data</Link>
                  </Hint>
                  <Felt
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Din mail"
                  />
                </Gruppe>

                <Knap type="submit" disabled={status === "sender"}>
                  {status === "sender" ? "Sender…" : "Send mit svar"}
                </Knap>
                {status === "fejl" && (
                  <Fejl role="alert">
                    Noget gik galt. Prøv igen, eller skriv til
                    kontakt@subreader.dk.
                  </Fejl>
                )}
              </form>
            </>
          )}
        </Article>
      </ContentContainer>
    </Layout>
  );
};

export default SurveyPage;
