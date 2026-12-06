# Pratik Pillai — Film portfolio

A Next.js App Router project with a Three.js trackball archive. The repo includes three five-second concept films, posters and Pratik’s edited portrait. The index counts published films automatically.

## Launch from your Mac

1. Unzip the download. In a new GitHub repository choose **Add file → Upload files**. Drag the extracted contents into the upload area and commit. The repository root should contain package.json, package-lock.json, app, components, content and public.
2. In Vercel choose **Add New → Project**, import that repository, select the **Next.js** preset and keep the repository root as the root directory. Use Node.js 24.x and the default build and output settings.
3. Select **Deploy**. After deployment, open the supplied domain. Edits committed to the connected production branch trigger a new build.

## Add a film

Edit content/portfolio.json. The order of the films array determines the screening order. Replace the sample entries as your films become available. Each slug must be unique, lowercase, and URL-friendly. Keep it stable when you rename a film so shared links continue working.

Example entry for a film whose files you add to public/media:

```json
{
  "slug": "mumbai-in-motion",
  "title": "Mumbai in Motion",
  "category": "Cinematography",
  "role": "Cinematography & edit",
  "poster": "/media/mumbai-poster.jpg",
  "preview": "/media/mumbai-preview.mp4",
  "fullVideo": "/media/mumbai-full.mp4",
  "previewStart": 0,
  "featured": true,
  "sample": false
}
```

Use a category exactly as written in the categories array. Featured films rotate on the homepage. Selecting a category queues all of its films. All published films appear in the work index and have a page at /films/the-slug. The full-film player preserves the frame, including portrait footage.

For the 44-film collection, keep the large masters on your Mac. Upload web playback copies to a video CDN or storage host and paste direct HTTPS media URLs into the same fields. Use browser-playable MP4 (H.264 video and AAC audio). Small clips and poster files can also live in public/media. A Mac file path or a cloud-drive sharing page cannot serve as a playback URL. External posters used on the WebGL sphere must allow cross-origin image loading.

A five-second export with previewStart set to 0 gives the quickest preview. To use a longer clip, set previewStart to the starting second within that clip. The player advances five seconds later or at the end of a shorter clip.

## Contact and branding

Set email in content/portfolio.json to your booking address to enable the Email Pratik button. Homepage copy lives in app/page.jsx and components/Archive.jsx. Colours and layout live in app/style.css. Replace public/media/pratik.webp to update the portrait.

## Run locally

With Node.js 24 installed, run npm ci followed by npm run dev. Open http://localhost:3000. For a production check run npm run build, then npm start.

## Trackball

The film archive maps poster cards onto a rotating sphere. Click and drag or use a touch gesture to rotate it. Select a visible poster to open its film. The adjacent list provides keyboard access to every film and works without WebGL. The sphere respects reduced-motion preferences and suspends rendering outside the viewport.
