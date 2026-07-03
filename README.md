# MkulimaHub — Static Website

Complete static HTML/CSS/JS website. No build step, no framework, no server required.

## Kutumia / Usage

1. Fungua `index.html` kwenye kivinjari (browser) chochote — hiyo ndiyo yote.
2. Au host popote: Netlify Drop, GitHub Pages, cPanel, Vercel static, S3, nk.

## Kurasa / Pages

- `index.html` — ukurasa mkuu
- `marketplace.html` — orodha ya mazao yote (search + filter kwa mkoa)
- `sell.html` — fomu ya kusajili mkulima
- `about.html` — kuhusu kampuni
- `contact.html` — mawasiliano

## Files

```
index.html
marketplace.html
sell.html
about.html
contact.html
styles.css       — CSS zote
partials.js      — header/footer/ticker inayoshirikiwa
listings.js      — data ya mazao + rendering
assets/*.jpg     — picha za mazao
```

## Kuhariri / Editing

- **Ongeza zao jipya**: hariri `listings.js`, ongeza kipengele kwenye `LISTINGS`.
- **Badilisha rangi**: hariri `--primary` (n.k.) juu ya `styles.css`.
- **Ongeza ukurasa mpya**: nakili `about.html`, badilisha maudhui, ongeza kwenye `partials.js` navigation.

## Deploy haraka

- **Netlify**: buruta folda hii kwa https://app.netlify.com/drop
- **GitHub Pages**: sukuma kwa repo, wezesha Pages
- **Yeyote**: pakia files zote kwa web host
