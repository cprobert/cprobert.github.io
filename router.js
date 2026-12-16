// The site's router (kiss-ssg 2.x build-script convention, tier 0: one file).
// Build:  npm run build    Preview with live reload:  npm run dev
// Check without publishing:  npm run check
//
// Migrated from the kiss-ssg 0.9.1 gen.js. Everything the old script did is
// still here — scan src/pages, write docs/ — plus what v2 needs to be honest:
// a failed build now rejects complete(), so it is caught and made loud.
import Kiss from 'kiss-ssg'

// GitHub Pages serves docs/ from master at the default github.io address;
// there is no custom domain (no CNAME), so the sitemap uses that address.
const siteUrl = 'https://cprobert.github.io'

// `npm run dev` builds into .kiss-dev (git-ignored), never docs/, so a dev
// build with its live-reload script can't be committed and deployed.
const dev = Kiss.mode === 'dev'

const kiss = new Kiss({
  siteUrl,
  folders: {
    build: dev ? './.kiss-dev' : './docs',
  },
})

kiss.scan().generate().sitemap()

await kiss.complete().catch((err) => {
  console.error(err.message)
  for (const failure of err.failures ?? []) {
    console.error(`  ${failure.buildTo || failure.view}: ${failure.error.message}`)
  }
  process.exitCode = 1
})
