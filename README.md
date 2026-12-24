<p align="center">
  <a href="https://jacobnorr.me"><img src="assets/hero.svg" alt="Jacob Norr. I build software, and the servers it runs on."></a>
</p>

Full-stack developer and infrastructure engineer. I spent over nine years building aerospace and medical electronics, where every defect had to be traced to its cause. I still work that way.

Now it's multi-tenant databases, containers, and the network underneath them. I ship products as [MagicApps](https://magicapps.dev), run a home lab I automated myself, and write up what I learn at [jacobnorr.me](https://jacobnorr.me).

<p align="center">
  <a href="https://jacobnorr.me"><img src="assets/button-portfolio.svg" alt="jacobnorr.me"></a>
  <a href="https://magicapps.dev"><img src="assets/button-magicapps.svg" alt="magicapps.dev"></a>
  <a href="https://jacobnorr.me/blog"><img src="assets/button-blog.svg" alt="Blog"></a>
  <a href="https://www.linkedin.com/in/jacob-norr"><img src="assets/button-linkedin.svg" alt="LinkedIn"></a>
  <a href="https://twitch.tv/magicinuse"><img src="assets/button-twitch.svg" alt="Twitch"></a>
</p>

<p align="center">
  <a href="https://magicapps.dev"><img src="assets/magicapps.svg" alt="MagicApps: four products, one company"></a>
</p>

<h3 align="center"><img src="assets/heading-released.svg" alt="Released"></h3>

<p align="center"><a href="https://veriquery.com"><img src="assets/veriquery.svg" alt="VeriQuery, surveys: ask a question and understand the answers. Released."></a><a href="https://github.com/MagicInUse/stipple"><img src="assets/stipple.svg" alt="Stipple, music visuals: moving light for anything your PC plays. Released, free and open source."></a></p>

- **[VeriQuery](https://veriquery.com)** builds a survey in minutes, shares it by link or QR code and shows the answers as clear charts. It's free for 5 surveys and 100 responses a month. My first solo product: it began as SurveyS and was rebuilt on PostgreSQL and TypeScript.<br>`Next.js` `TypeScript` `PostgreSQL` `Stripe`
- **[Stipple](https://github.com/MagicInUse/stipple)** draws along with anything your PC plays, in a small window or across a spare monitor. Free and open source for Windows and Linux, with 13 scenes and no account.<br>`Rust` `wgpu` <a href="https://github.com/MagicInUse/stipple/releases/latest"><img src="https://img.shields.io/github/v/release/MagicInUse/stipple?style=flat-square&label=latest&labelColor=141814&color=22dd22" alt="Latest Stipple release" align="top"></a>
- **[Ad-free solitaire](https://solitaire.magicapps.dev)** exists because I got sick of solitaire apps packed with ads, so I made one without any. It plays in the browser.<br>`TypeScript` `PWA`

<h3 align="center"><img src="assets/heading-in-progress.svg" alt="In progress"></h3>

<p align="center"><a href="https://magicstick.magicapps.dev"><img src="assets/magicstickbot-image.svg" alt="The MagicStickBot dashboard during a stream: live chat, recent follows and cheers, and quick buttons for a vote, a giveaway, a heist and a clip."></a><a href="https://magicstick.magicapps.dev"><img src="assets/magicstickbot-words.svg" alt="MagicStickBot, stream chat: run your stream chat from one window. Invite only for now."></a></p>

- **[MagicStickBot](https://magicstick.magicapps.dev)** is my Twitch bot, rebuilt from a Windows program into one that runs online: a streamer logs in with Twitch and the bot just runs. There's a dashboard in the browser, an overlay for OBS, and a Windows app that lets viewers set off sounds and full-screen effects on the streamer's own screen. Invite only for now.<br>`TypeScript` `Fastify` `PostgreSQL` `React` `Tauri`

<h3 align="center"><img src="assets/heading-coming-soon.svg" alt="Coming soon"></h3>

<p align="center"><a href="https://magicapps.dev"><img src="assets/rosterrivals-words.svg" alt="RosterRivals, tournaments: teams, brackets and rankings for gaming events. Coming soon."></a><a href="https://magicapps.dev"><img src="assets/rosterrivals-image.svg" alt="A RosterRivals bracket for 16 players, from the first round to the final."></a></p>

- **RosterRivals** sets up a tournament, takes results from a phone and tracks a rating for every game you play. Single and double elimination, round robin with a standings table, team pages and team tournaments.<br>`Next.js` `React Native` `Express`

<h3 align="center"><img src="assets/heading-route.svg" alt="The road to my home lab"></h3>

<p align="center"><a href="https://jacobnorr.me/showcase/ptir"><img src="assets/road-1.svg" alt="Stops 0 to 2: you ask for jacobnorr.me, Cloudflare takes the request at the edge, and Traefik answers on a cloud server with a public address."></a><a href="https://jacobnorr.me/showcase/ptir"><img src="assets/road-2.svg" alt="Stops 3 to 5: a WireGuard tunnel gets past the double NAT, a second Traefik on the home server picks the service, and a scanned, read-only container serves the page."></a></p>

My site is served from a machine at home, and so is MagicStickBot. My internet provider doesn't give me a public address, so I built a way around it: a small cloud server holds the address and passes each request through a WireGuard tunnel. The whole path is written in Ansible, so I can rebuild a host, and every image is scanned before it goes live. I call it Ptír, short for palantír. [See how it works](https://jacobnorr.me/showcase/ptir).

<h3 align="center"><img src="assets/heading-workshop.svg" alt="Also in the workshop"></h3>

- **[Local AI rig](https://jacobnorr.me/blog/2026-08-squeezing-40k-context-into-16gb-the-ultimate-homelab-ai-setup)** is a language model running at home with a 40k context window on a 16GB card. The blog has the full build journal.<br>`vLLM` `Proxmox` `systemd`
- **[ERP front end](https://jacobnorr.me/showcase/erp-frontend)** is a faster screen for people on a production floor, built over an ERP system that slowed them down. It's an internal tool, built to fit ITAR and ISO requirements, so there is no public demo.<br>`Backend for frontend` `API integration`
- **[CNC-Tank](https://github.com/MagicInUse/CNC-Tank)** is a robot you drive from a browser. It checks the G-code, maps the toolpath live and takes firmware updates over the air.<br>`ESP32` `GRBL` `React` `Socket.IO`
- **[MagicPi-NVR](https://github.com/MagicInUse/MagicPi-NVR)** is a set of ESP32 cameras that record to a Raspberry Pi on the home network.<br>`ESP32` `Raspberry Pi` `TypeScript`
- **[Terminal blog](https://jacobnorr.me/showcase/blog-system)** is the blog on my site. Posts are Markdown files, and you browse them with `ls` and `grep`.<br>`React` `Markdown` `Vite`

<h3 align="center"><img src="assets/heading-stack.svg" alt="What I build with"></h3>

<div align="center">
<table>
  <tr><th align="left">Languages</th><td><code>TypeScript</code> <code>JavaScript</code> <code>Rust</code> <code>C++</code> <code>SQL</code></td></tr>
  <tr><th align="left">Front end</th><td><code>React</code> <code>Next.js</code> <code>Vite</code> <code>Tailwind CSS</code> <code>Tauri</code> <code>React Native</code></td></tr>
  <tr><th align="left">Back end</th><td><code>Node.js</code> <code>Express</code> <code>Fastify</code> <code>PostgreSQL</code> <code>MongoDB</code> <code>Stripe</code></td></tr>
  <tr><th align="left">Infrastructure</th><td><code>Docker</code> <code>Ansible</code> <code>Traefik</code> <code>WireGuard</code> <code>Proxmox</code> <code>AlmaLinux</code> <code>Cloudflare</code> <code>AWS</code> <code>vLLM</code></td></tr>
  <tr><th align="left">Hardware</th><td><code>ESP32</code> <code>Raspberry Pi</code> <code>GRBL</code> <code>CNC</code> <code>3D printing</code></td></tr>
</table>
</div>

<h3 align="center"><img src="assets/heading-blog.svg" alt="From the blog"></h3>

Notes from the home lab and the code editor. [All of them are here](https://jacobnorr.me/blog).

- [Squeezing 40k Context into 16GB: The Ultimate Homelab AI Setup](https://jacobnorr.me/blog/2026-08-squeezing-40k-context-into-16gb-the-ultimate-homelab-ai-setup)
- [Taming the Whale: From Scary DevOps Tool to Daily Driver](https://jacobnorr.me/blog/2026-01-taming-the-whale-from-scary-devops-tool-to-daily-driver)
- [Magic Strings & Railway Switches: Why JavaScript Enums Saved My Sanity](https://jacobnorr.me/blog/2026-01-magic-strings-railway-switches-why-javascript-enums-saved-my-sanity)
- [Ghost in the Shell: Solving SPA SEO with Cloudflare Workers](https://jacobnorr.me/blog/2026-01-ghost-in-the-shell-solving-spa-seo-with-cloudflare-workers)
- [sudo ./init: The Genesis of MagicApps.dev](https://jacobnorr.me/blog/2026-01-sudo-init-the-genesis-of-magicappsdev)

<h3 align="center"><img src="assets/heading-afk.svg" alt="Away from the keyboard"></h3>

I started by making StarCraft maps. Wiring up triggers in the StarCraft and Warcraft III map editors taught me to think in systems before I knew what an algorithm was.

Away from the keyboard there's 3D printing, CNC machines, ESP32 boards and a guitar, which I sometimes play on [Twitch](https://twitch.tv/magicinuse). The rest of the time I'm questing in WoW, breaking blocks in Minecraft or playing Rocksmith.

<h3 align="center"><img src="assets/heading-contact.svg" alt="Get in touch"></h3>

<p align="center">
  <a href="https://jacobnorr.me/contact"><img src="assets/button-contact.svg" alt="Get in touch"></a>
  <a href="https://www.linkedin.com/in/jacob-norr"><img src="assets/button-linkedin.svg" alt="LinkedIn"></a>
  <a href="https://jacobnorr.me/contact"><img src="assets/button-resume.svg" alt="Ask for my resume"></a>
</p>

<p align="center"><sub>For a resume, choose "Resume" on the contact form and tell me about the role. I'll reply with a current copy.</sub></p>

<p align="center"><img src="assets/heading-end.svg" alt=""></p>
