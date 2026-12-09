import React, { useEffect, useState } from "react";
import styled from "styled-components";
import Layout from "../components/Layout";
import SEO from "../components/SEO";
import Content from "../components/Content";

// Takkeside for feedback ved opsigelse (9/12-2026).
// Knapperne i opsigelsesmailen linker hertil: /tak?grund=pris&k=<kunde-handle>
// Svarene modtages med Netlify Forms (formularen "opsigelse-feedback").
// To svar pr. kunde: "klik" sendes automatisk, når siden åbner (grunden er registreret),
// og "uddybning" sendes, hvis kunden skriver en besked og trykker Send (opdaterer svaret).
// Klikket sendes med JavaScript, så mailprogrammers link-scannere ikke registrerer falske svar.
// Formularen er en del af den statiske HTML, så Netlify finder den ved deploy.

const GRUNDE: Record<string, string> = {
  pris: "Prisen",
  "bruger-ikke": "Jeg bruger det ikke nok",
  "mangler-film": "Der mangler film eller serier",
  andet: "Andet",
};

const ContentContainer = styled(Content)`
  background: #fff;
  max-width: initial;
`;

const Article = styled.article`
  min-height: 80vh;
  padding: 140px 1rem 160px;
  box-sizing: border-box;
  max-width: 640px;
  margin: 0 auto;
  color: var(--p);
  @media (min-width: 500px) {
    padding: 200px 2rem 200px;
  }
`;

const Heading = styled.h1`
  margin: 0 0 1rem;
  font-weight: 300;
  color: var(--primaryHeading);
  font-size: 2rem;
`;

const Valgt = styled.p`
  display: inline-block;
  background: #eef5ff;
  color: var(--primaryHeading);
  border-radius: 999px;
  padding: 0.35rem 1rem;
  font-size: 0.95rem;
`;

const Felt = styled.textarea`
  width: 100%;
  min-height: 140px;
  box-sizing: border-box;
  border: 1px solid #d6dce6;
  border-radius: 10px;
  padding: 0.8rem;
  font: inherit;
  margin: 0.5rem 0 1rem;
`;

const Knap = styled.button`
  background: var(--blue);
  color: #fff;
  border: 0;
  border-radius: 999px;
  padding: 0.8rem 1.8rem;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  &:disabled {
    opacity: 0.6;
    cursor: default;
  }
`;

const Skjult = styled.p`
  display: none;
`;

const encode = (data: Record<string, string>) =>
  Object.keys(data)
    .map(k => encodeURIComponent(k) + "=" + encodeURIComponent(data[k]))
    .join("&");

const TakPage: React.FC = () => {
  const [grund, setGrund] = useState("");
  const [kunde, setKunde] = useState("");
  const [besked, setBesked] = useState("");
  const [status, setStatus] = useState<"" | "sender" | "sendt" | "fejl">("");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const g = p.get("grund") || "";
    setGrund(GRUNDE[g] ? g : "");
    const k = (p.get("k") || "").slice(0, 64);
    setKunde(k);
    if (!GRUNDE[g]) return;
    // Registrér grunden én gang pr. browser-session (ikke igen ved genindlæsning).
    const flag = "tak-klik-" + g + "-" + k;
    try {
      if (sessionStorage.getItem(flag)) return;
      sessionStorage.setItem(flag, "1");
    } catch {
      // sessionStorage kan være slået fra; så registreres klikket bare igen.
    }
    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: encode({ "form-name": "opsigelse-feedback", type: "klik", grund: g, kunde: k, besked: "" }),
    }).catch(() => undefined);
  }, []);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sender");
    try {
      const r = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": "opsigelse-feedback", type: "uddybning", grund, kunde, besked }),
      });
      setStatus(r.ok ? "sendt" : "fejl");
    } catch {
      setStatus("fejl");
    }
  };

  return (
    <Layout>
      <SEO title="Tak for din feedback" />
      <ContentContainer>
        <Article>
          <Heading>Tak, det hjælper os 🙏</Heading>
          {grund && <Valgt>Din grund: {GRUNDE[grund]}</Valgt>}
          {status === "sendt" ? (
            <p>Tak! Vi har modtaget din besked. Jeg læser alle svar selv. – Christian</p>
          ) : (
            <form
              name="opsigelse-feedback"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={send}
            >
              <input type="hidden" name="form-name" value="opsigelse-feedback" />
              <input type="hidden" name="type" value="uddybning" />
              <input type="hidden" name="grund" value={grund} />
              <input type="hidden" name="kunde" value={kunde} />
              <Skjult>
                <label>
                  Udfyld ikke dette felt: <input name="bot-field" />
                </label>
              </Skjult>
              <p>
                Vil du fortælle lidt mere? Det er helt frivilligt, men hver en sætning hjælper os med at
                gøre SubReader bedre.
              </p>
              <label htmlFor="besked">Din besked</label>
              <Felt id="besked" name="besked" value={besked} onChange={e => setBesked(e.target.value)} />
              <Knap type="submit" disabled={status === "sender"}>
                {status === "sender" ? "Sender…" : "Send"}
              </Knap>
              {status === "fejl" && (
                <p>Noget gik galt. Du er velkommen til at skrive til kontakt@subreader.dk i stedet.</p>
              )}
            </form>
          )}
        </Article>
      </ContentContainer>
    </Layout>
  );
};

export default TakPage;
