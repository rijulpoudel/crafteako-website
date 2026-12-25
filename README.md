# Crafteako

Rijul Poudel’s photography and film portfolio. The site uses Next.js, React and TypeScript. It serves photographs from `public/` and Cloudinary, streams films from YouTube and sends inquiries through Web3Forms.

## Local setup

Run `npm ci` from the directory that contains `package.json`. Create an untracked `.env.local` file with the public settings for the site.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Cloudinary account for remote photos and link previews |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Web3Forms access key for the inquiry form |
| `NEXT_PUBLIC_SITE_URL` | Public origin for canonical links, previews and the sitemap. Defaults to `https://www.crafteako.com` |

Run `npm run dev` and open the address printed in the terminal. Restart the server after changing these settings. The browser can read all three values. Keep private credentials out of them.

## Edit the work

- **Albums.** Add a project to [data/projects.ts](data/projects.ts) with a unique ID, cover, description and ordered photos. Give each photo dimensions and alt text. Use a path starting with `/` for a local file or a Cloudinary public ID for a remote photo. If you rename a project, keep the old ID in `aliases`.
- **Stories.** Add chapters under that ID in [data/stories.ts](data/stories.ts). Each row holds one photo or a pair. For example, `[[14, 15], [16]]` puts frames 14 and 15 together, then displays frame 16 on its own. An album without chapters opens in Gallery view.
- **Homepage.** Choose the album order and photos in [StudioCover.tsx](components/home/StudioCover.tsx). The first entry starts in the center. Omit `frame` to use an album’s cover. Each print opens the album. Edit the introduction in [StatementBio.tsx](components/home/StatementBio.tsx).
- **Services.** Edit the veil and family photos in [Weddings](app/weddings/page.tsx), the interactive sequence in [Proposals](app/proposals/page.tsx), and the staggered columns in [PortraitWall.tsx](app/graduations/PortraitWall.tsx). The original `/?work=` links for those three services redirect to their pages.
- **Explore.** Edit `leads` in [app/portfolio/page.tsx](app/portfolio/page.tsx) to choose the opening photos. The wall mixes in the remaining photos from each album.
- **Films.** Add credits, artwork, YouTube links and a start time in seconds to [data/films.ts](data/films.ts). [DirectorReel.tsx](components/DirectorReel.tsx) plays 18 seconds from each film in list order.
- **Bookings.** Update graduation prices and deliverables in [data/packages.ts](data/packages.ts). Edit session prompts and booking actions in [data/sessions.ts](data/sessions.ts). The old `/new-grads-2026` URL redirects to `/graduations`.

Frame numbers start at 1 and follow the order of `albumImages`. A shared link such as `/albums/asem-himal?frame=14` points to the photo in that position. Append new frames to preserve shared links. If you reorder an album, check its story, homepage print, service page and Explore selections.

Bhattu’s graduation album has a separate layout in [public/albums/bhattu](public/albums/bhattu). The website features a selection of the camera photos from this album. A shared photo link uses the same ID as the weekend gallery, for example `/albums/bhattu?frame=c9736`. The former `/for/bhattu` address redirects to the public album.

## Check a release

```sh
npm run lint
npx tsc --noEmit --incremental false
npm run build
npm run start
```

- Check the homepage on a narrow phone and a desktop. Open a story, switch to Gallery and try the viewer with swipe, arrow keys and Escape.
- Open a shared photo link in a fresh tab and verify its image. Check the public domain in `/sitemap.xml`.
- Play the reel and open each full film. Check that reduced motion disables automatic previews.
- Follow a graduation package link and confirm the form selects it. For local submission tests, intercept the Web3Forms request to avoid sending a real inquiry.
