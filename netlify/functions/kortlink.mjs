// Kort link i SMS'er om fejlede betalinger: subreader.dk/k/<kode> -> kundens betalingsside hos Frisbii.
// <kode> er de sidste 32 tegn af Frisbiis eget link (hosted_page_links.payment_info).
// Intet gemmes, og der kan kun viderestilles til Frisbii. Alt andet ender på forsiden.
const FRISBII = "https://checkout.frisbii.com/#/subscription/pay/da_DK/f3cb71efbf9240a54f89bcca3f7e24a8/";

export default async (req) => {
  const kode = new URL(req.url).pathname.replace(/^\/k\//, "").replace(/\/$/, "");
  const gyldig = /^[0-9a-f]{32}$/.test(kode);
  return new Response(null, {
    status: 302,
    headers: {
      Location: gyldig ? FRISBII + kode : "https://www.subreader.dk/",
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
      "X-Robots-Tag": "noindex",
    },
  });
};

export const config = { path: "/k/*" };
