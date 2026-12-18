// const path = require("path");
// exports.onCreateNode = ({ node, actions, getNode }) => {
//   const { createNodeField } = actions;
//   if (node.internal.type === `Mdx`) {
//     const parentNode = getNode(node.parent);
//     const lang = parentNode.relativeDirectory.split(/([^\/]*)\/*$/)[1];
//     const value = `/blog/${
//       lang + "/" + node.frontmatter.title + "-" + node.frontmatter.date
//     }`
//       .toLowerCase()
//       .trim()
//       .replace(/ /g, "");

//     createNodeField({
//       name: `slug`,
//       node,
//       value,
//     });

//     createNodeField({
//       name: `lang`,
//       node,
//       value: lang,
//     });
//   }
// };

// exports.createPages = async ({ graphql, actions, reporter }) => {
//   const { createPage } = actions;
//   const result = await graphql(`
//     query {
//       allMdx {
//         edges {
//           node {
//             id
//             fields {
//               slug
//             }
//           }
//         }
//       }
//     }
//   `);

//   if (result.errors) {
//     reporter.panicOnBuild('🚨  ERROR: Loading "createPages" query');
//   }

//   // Create blog post pages.
//   const posts = result.data.allMdx.edges;

//   posts.forEach(({ node }) => {
//     createPage({
//       path: node.fields.slug,
//       component: path.resolve(`./src/templates/blog-template.tsx`),
//       context: { id: node.id },
//     });
//   });
// };

// ---- Guides (/guide/<slug>/) og sitemap.xml ----------------------------------------------------
// Guidernes indhold ligger i src/guides/guides.ts; her læses kun deres slugs, så siderne kan oprettes.
const fs = require("fs");
const path = require("path");

const guideSlugs = () => {
  const src = fs.readFileSync(path.resolve(__dirname, "src/guides/guides.ts"), "utf8");
  return [...src.matchAll(/^\s*slug: "([a-z0-9-]+)",/gm)].map((m) => m[1]);
};

exports.createPages = async ({ actions }) => {
  guideSlugs().forEach((slug) => {
    actions.createPage({
      path: `/guide/${slug}/`,
      component: path.resolve("./src/templates/guide.tsx"),
      context: { slug },
    });
  });
};

// Sider der ikke skal i Googles indeks (login, konto, betaling, tak- og testsider)
const SITEMAP_UDELAD = /^\/(404(\.html)?|dev-404-page|account|sign-in|subscription|get-started|tak|survey2026|opsaetning-af-subreader-school)(\/|$)/;

exports.onPostBuild = async ({ graphql, reporter }) => {
  const res = await graphql(`{ allSitePage { nodes { path } } }`);
  if (res.errors) {
    reporter.warn("sitemap.xml: kunne ikke hente sider");
    return;
  }
  const site = "https://subreader.dk";
  const paths = [...new Set(res.data.allSitePage.nodes.map((n) => n.path))]
    .filter((p) => !SITEMAP_UDELAD.test(p))
    .map((p) => (p.endsWith("/") ? p : `${p}/`))
    .sort();
  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    paths.map((p) => `  <url><loc>${site}${p === "//" ? "/" : p}</loc></url>`).join("\n") +
    `\n</urlset>\n`;
  fs.writeFileSync(path.resolve(__dirname, "public/sitemap.xml"), xml);
  reporter.info(`sitemap.xml: ${paths.length} sider`);
};
