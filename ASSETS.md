# Assets

All photos and video in this demo are ChefPro Guyana's own public marketing material, collected on 11 Dec 2026 from their public Facebook page and TikTok account. They are used here only for a pitch/concept demo. **Get ChefPro Guyana's sign-off before any public launch.**

Text-heavy flyers (mostly the 1254×1254 and 1086×1448 graphics) were skipped. Only real photos of units, interiors, construction and delivery were kept.

## Processing

- Photos: downloaded at the largest size Facebook serves (`scontent` CDN, 1536×2048 / 2048×1536 / 1600×1199 / 1200×1600 / 1086×1448), resized to max 2000px, and given one shared grade with ImageMagick (`-sigmoidal-contrast 2.5,45% -modulate 101,106,100`, red ×1.025, blue ×0.97) so the set reads as one warm, consistent family. Served through `astro:assets` as responsive AVIF/WebP.
- Hero video: 8-second muted cut (16s–24s) of the "3-bed $9.3M" walkthrough, faded in/out for a seamless loop, light contrast/saturation lift. Encoded as H.264 MP4 (1.0 MB) and VP9 WebM (0.7 MB), 540×960. Poster frame at 16.5s (`src/assets/hero-poster.jpg`, `public/video/hero-poster.webp`).
- Social thumbnails: single frames pulled from each video with ffmpeg.

## Photos (`src/assets/photos/`)

All from the ChefPro Guyana Facebook photos tab. Source URL pattern: `https://www.facebook.com/photo/?fbid=<fbid>`

| File | fbid | Original size | Content |
|---|---|---|---|
| exterior-wood-front.jpg | 122195543366939617 | 2048×1536 | Single-storey home, wood-look cladding, veranda |
| exterior-wood-angle.jpg | 122195543480939617 | 2048×1536 | Same home, angled view |
| interior-wardrobe.jpg | 122195543384939617 | 1536×2048 | Built-in wardrobe |
| interior-hallway.jpg | 122195543450939617 | 1536×2048 | Hallway with SPC flooring |
| interior-room.jpg | 122195543534939617 | 1536×2048 | Empty room |
| interior-kitchen.jpg | 122195543570939617 | 1536×2048 | Kitchen counter and sink |
| interior-hall-glass.jpg | 122195543618939617 | 1536×2048 | Corridor with frosted glass door |
| two-storey-showroom-front.jpg | 122195779280939617 | 1600×1199 | Two-storey stone-clad unit in showroom |
| two-storey-showroom-angle.jpg | 122195779298939617 | 1600×1199 | Same, angled |
| two-storey-showroom-wide.jpg | 122195779364939617 | 1600×1199 | Same, wide |
| compound-pool-dusk.jpg | 122195837630939617 | 1536×2048 | Two-storey units beside a pool at dusk |
| two-storey-balcony.jpg | 122197758374939617 | 1536×2048 | Two-storey unit with balcony |
| glass-unit-install.jpg | 122197758398939617 | 1536×2048 | Glass-fronted business unit being installed |
| blue-unit-aerial.jpg | 122197758458939617 | 1536×2048 | Blue unit on site, aerial |
| yard-aerial.jpg | 122198288702939617 | 1536×2048 | Units on site, aerial |
| aframe-blue-aerial.jpg | 122198290100939617 | 1200×1600 | Blue unit and A-frame, aerial |
| blue-unit-lift.jpg | 122198290058939617 | 1200×1600 | Blue unit with scissor lift |
| aframe-bedroom.jpg | 122198290130939617 | 1086×1448 | Warm A-frame bedroom interior |

## Video

| File | Source |
|---|---|
| `public/video/hero-walkthrough.mp4` / `.webm` | Facebook video "3-bed $9.3M": https://www.facebook.com/61578188532137/videos/1816176536235424/ |
| `src/assets/hero-poster.jpg` | Frame from the same video |

## Social thumbnails (`src/assets/social/`)

| File | Links to |
|---|---|
| tt-7698775501091147009.jpg | https://www.tiktok.com/@chefpro.guyana/video/7698775501091147009 |
| tt-7701369517439470869.jpg | https://www.tiktok.com/@chefpro.guyana/video/7701369517439470869 |
| tt-7707270849585319186.jpg | https://www.tiktok.com/@chefpro.guyana/video/7707270849585319186 |
| fb-3bed.jpg | https://www.facebook.com/61578188532137/videos/1816176536235424/ |
| fb-fullpackage.jpg | https://www.facebook.com/61578188532137/posts/122173119254939617/ |

View counts shown on the TikTok cards are as listed by TikTok on 11 Dec 2026.

## Fonts

Inter Tight and Instrument Serif (SIL Open Font License), self-hosted via Fontsource.
