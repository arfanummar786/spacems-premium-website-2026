/**
 * HAT media configuration.
 *
 * The film is a SpaceMS 3D-rendered product demo (1280×720, 24 fps, 32 s, no audio). It plays at the top of the HAT page,
 * muted, looped and inline. To replace it, overwrite the files below, keeping a 16:9 H.264 MP4 without audio.
 * Set `video` to null to fall back to the poster image.
 *
 * "Height Adjustable Table.mp4" in the project root is a third-party (Featherlite) promotional film: do not use it here.
 */
export const hatMedia: { poster: string; video: string | null; videoWebm: string | null } = {
  poster: "/assets/video/hat-demo-poster.jpg",
  video: "/assets/video/hat-demo.mp4",
  videoWebm: null,
};
