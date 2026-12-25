# Firework Night: website

Landing page, Privacy Policy, Terms of Use and Support for **Firework Night: Zombie Shooter**
(iPhone, iPad and Android). Plain static HTML and CSS, no build step, served by GitHub Pages.

- `index.html`: landing page
- `privacy.html`, `terms.html`, `support.html`: the links the App Store and Google Play ask for
- `img/`: icon and screenshots, made smaller from the game's `store/` folder
- `fonts/`: Rajdhani (SIL Open Font License, see `fonts/Rajdhani_OFL.txt`), served from here so
  the site loads nothing from other companies

The badges in `index.html` link to the live store pages: App Store https://apps.apple.com/app/id6849453121 and Google Play https://play.google.com/store/apps/details?id=com.reach.fireworknight.

Pages are linked without `.html` (`/privacy`, `/terms`, `/support`); GitHub Pages serves both forms, so the `.html` links in the app and store listings keep working. `404.html` uses absolute `/firework-night-site/` paths because GitHub serves it at any missing address.
