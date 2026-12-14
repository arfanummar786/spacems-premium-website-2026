/**
 * HAT media configuration.
 *
 * VIDEO STATUS: no authentic SpaceMS HAT film is available yet.
 * The video supplied for this project ("Height Adjustable Table.mp4") is a third-party (Featherlite) promotional film
 * with that brand's titles and end card, so it is intentionally NOT used on this website.
 *
 * When a SpaceMS-owned product film is ready (white studio, front-facing, 16:9, H.264 MP4, 1920×1080, no audio):
 *   1. save it as /public/assets/video/hat-demo.mp4 (optionally also hat-demo.webm)
 *   2. set `video` below to "/assets/video/hat-demo.mp4"
 * The HAT page and homepage will then autoplay it muted, looped and inline, using the poster below.
 */
export const hatMedia: { poster: string; video: string | null; videoWebm: string | null } = {
  poster: "/assets/hat/hat-product-reference.png",
  video: null,
  videoWebm: null,
};
