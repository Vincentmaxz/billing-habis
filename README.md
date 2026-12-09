# BILLING HABIS! — One Hour at the Warnet: An Internet Nostalgia Machine, 1999–2016 (live + MIT)

One paid hour at PC 07 in a **warnet** (Indonesian internet café): 6 eras,
1999–2016, each shown twice — around the world, and in the booth.

![BILLING HABIS claim screenshot](claim-screenshot.png)

**Play:** https://vincentmaxz.github.io/billing-habis/ ·
**Bounty:** https://poidh.xyz/base/bounty/1585

- Scratch a voucher, write a Friendster testimonial, haggle in a forum
  thread, swap BBM PINs — one billing hour, six booth games, six stamps.
- Every fact sourced and labelled released vs culturally alive; correct
  era-site Wayback links (kaskus.us for 2008).
- No login · No trackers · MIT · Recreations, not screenshots. The booth is
  recreated; the history is sourced.

## How to play

1. **Mulai 1 Jam / Start Your Hour** starts the billing clock (59:59), or pick
   **Mode santai / No timer**. The timer can be paused, extended
   (*nambah* = add time) or switched off; expiry never deletes progress.
2. Answer the first authentic choice — *Billing jalan. Kamu buka apa dulu?*
3. In each era, flip **Around the world / Di warnet**, read sourced facts
   (labelled **released** vs **culturally alive** vs **snapshot**), play the
   booth micro-game to earn the era stamp, and answer the cashier's quiz.
4. Collect 6 stamps, download your **member card PNG** (1080×1350), and sign
   the cashier's guestbook (stored only on your device).

Booth games: join `#jakarta` and save an interrupted download (1999), write a
testimonial in the PC queue (2003), scratch a voucher and pick *paket malam*
(2005), haggle and *sundul* a fictional buy-sell thread (2008), swap BBM PINs
and catch signal (2012), find a creature silhouette and tap Stories rings
(2016).

## Run locally

No build step, no dependencies, no webfonts:

```sh
python3 -m http.server 8000
# open http://localhost:8000/
```

Opening `index.html` directly also works. Deep links:
`?era=2008&view=warnet&started=1`.

Regenerate the OG image with `python3 tools/make_og.py` (Pillow).
Validate data/links with `node tests/validate.mjs`.

## Accessibility

Portrait-first (320px, no horizontal overflow), body 16px, facts ≥14px,
targets ≥44/48px, 4.5:1 contrast, visible focus, keyboard play,
milestone-only timer announcements, no-timer mode before play,
pause/extend/disable timer, reduced-motion media query + in-app toggle,
zoom allowed, inputs ≥16px, synthesized audio only after a user gesture
with a persistent mute and visual equivalents for every cue.

## Historical sources

Every fact in the app links to its source. Release dates are labelled
**released**; things that were merely felt in the booth that year are labelled
**culturally alive**. Notable accuracy choices: Facebook 2008 is adoption, not
launch; Nyan Cat is a 2011 meme echoing in 2012; BBM's Indonesian peak is not
placed in 2005; the buy-sell forum's founding year is unverified and not
claimed; Pokémon GO reached Indonesia in early August 2016; the 2008 Kaskus
Wayback link correctly uses `kaskus.us`.

- Kaskus founding (6 Nov 1999): https://ojs.uajy.ac.id/index.php/jik/article/download/597/621/1362 · https://en.wikipedia.org/wiki/Kaskus
- Napster: https://en.wikipedia.org/wiki/Napster
- GeoCities: https://blog.archive.org/2009/08/25/geocities-preserved/ · snapshot https://web.archive.org/web/19991128084647/http://geocities.yahoo.com/home/
- mIRC: https://www.mirc.com/khaled.html
- Indonesia internet users (World Bank IT.NET.USER.ZS, ITU source): https://api.worldbank.org/v2/country/idn/indicator/IT.NET.USER.ZS?format=json&date=1960:2030
- Friendster: https://en.wikipedia.org/wiki/Friendster · snapshot https://web.archive.org/web/20040114034210/http://www.friendster.com/index.jsp
- MySpace: https://www.britannica.com/print/article/1104957
- Ragnarok Online Indonesia / Lyto: https://insidegames.asia/the-rise-of-lyto-an-online-gaming-giant-in-indonesia/
- Counter-Strike: https://history.purple-magic.com/en/jun/19/release-of-the-first-counter-strike/
- Yahoo! Messenger: https://en.wikipedia.org/wiki/Yahoo_Messenger
- YouTube: http://www.britannica.com/EBchecked/topic/1262578/YouTube
- BlackBerry Messenger: https://en.wikipedia.org/wiki/BlackBerry_Messenger
- Warnet rituals / vouchers / paket malam (nostalgia sources): https://duniagames.co.id/amp/discover/article/gen-z-gak-relate-pengalaman-main-di-warnet-era-tahun-2000-an · https://gamebrott.com/istilah-keseharian-warnet-yang-kalian-kenal/
- Facebook: https://www.cnn.com/world/facebook-fast-facts?cid=external-feeds_iluminar_meta
- Friendster 2008: https://techcrunch.com/2008/02/27/the-global-race-among-social-networks-heats-up-keep-an-eye-on-hi5-friendster-and-imeem/
- Kaskus nearest verified snapshot (9 Jan 2009): https://web.archive.org/web/20090109044459/http://www.kaskus.us/
- Instagram timeline: https://en.wikipedia.org/wiki/Timeline_of_Instagram
- Nyan Cat / pixel art: https://knowyourmeme.com/memes/cultures/pixel-art
- Pokémon GO: https://en.wikipedia.org/wiki/Pok%C3%A9mon_Go · Indonesia launch https://www.gamespot.com/articles/pokemon-go-launches-in-15-new-countries/1100-6442416/
- Instagram Stories: https://about.instagram.com/blog/announcements/introducing-instagram-stories
- CERN web licensing: https://home.cern/science/computing/the-birth-of-the-web/licensing-web

## Original-assets note

Unofficial nostalgia reconstruction. Brand names are mentioned nominatively
for historical reference. All artwork is original CSS/SVG/canvas, all dialogue
is fictional, and all sound is synthesized in the browser. No logos,
screenshots, memes, music, or rival code/text/assets were copied.

## License

MIT — see [LICENSE](LICENSE).
