# Image sources and licences

Last updated: 14 December 2026

All images are stored locally under `public/assets/`. Next.js `<Image>` serves them as responsive AVIF/WebP automatically.

## 1. Assets supplied by SpaceMS for this project

| File | Notes |
| --- | --- |
| `hat/hat-product-reference.png` | HAT product reference photograph (supplied as "Height adjustable table - HAT.png"). Used as the HAT product image and video poster. |
| `hero/executive-desk-studio-banner.jpg` | Supplied as "banner-table.jpg". The same image appears on spacems.com. |

**Not used:**

- **"Height Adjustable Table.mp4"**: a third-party promotional film branded **Featherlite** (titles and end card). It must not be edited or published as SpaceMS footage. See `src/data/hat.ts`.
- **"Modern Office Furniture Collection-1/2.png", "SpaceMS Furniture Catalogue Collection-4.png", "SpaceMS Office Furniture Collection Grid-3.png"**: labelled collage boards that look computer-generated. They are not used as product photography.

## 2. Images from the official SpaceMS website (spacems.com)

These were downloaded from the company's own website.

- **Logo:** `logo/spacems-logo.svg` (wp-content/uploads/2026/06/Logo.svg) and `logo/spacems-logo-footer.svg` (theme footer logo).
- **Projects** (real completed SpaceMS installations, from https://www.spacems.com/projects/): `projects/nutanix-*`, `projects/infosys-chennai-*`, `projects/infosys-chennai-phase-1-*`, `projects/infosys-phase-2-*`, `projects/hitachi-*`, `projects/alorica-*`, `projects/tec-helios-*`, `projects/spacems-projects-banner.jpg`.
- **Products:** `workstations/spacems-workstation.jpg`, `executive-furniture/spacems-cabin-table.jpg`, `storage-solutions/spacems-storage.jpg`, `conference-tables/spacems-meeting-room.jpg`, `office-desks/spacems-high-table.jpg`, `soft-seating/spacems-soft-seating.jpg`, `ergonomic-seating/spacems-chairs.jpg`.
- **Manufacturing** (from /manufacturing-capacity/): `manufacturing/spacems-*`. Whether these show the SpaceMS facility itself has not been confirmed, so the site labels them "Imagery as published on spacems.com".
- **About and hero:** `about/spacems-*`, `hero/spacems-contact-banner.jpg`, `hero/spacems-products-banner.png`.

> Please confirm that SpaceMS holds the rights to use these images on the new website. Some may be stock images originally licensed for the current site.

## 3. Licensed stock photography (Unsplash License)

Licence: Unsplash License (https://unsplash.com/license). Free for commercial and non-commercial use, and no attribution is required. You may not sell the photos unaltered or build a competing image service. These were all chosen with the search filter `license=free`, which excludes Unsplash+ content.

**Important:** these photos show *generic* furniture. They are **not** SpaceMS-manufactured products. On the website each one carries an "Illustrative image" label.

Downloaded from `https://images.unsplash.com/<photo-id>?w=2000&q=80&fm=webp`.

| Local file | Original photo page |
| --- | --- |
| `workstations/open-plan-benching-workstations.webp` | https://unsplash.com/photos/an-office-with-a-lot-of-desks-and-chairs-pYlBAu3de0w |
| `workstations/white-desk-rows-frosted-partitions.webp` | https://unsplash.com/photos/office-workspace-with-white-desks-PG8NyM_Mcts |
| `workstations/linear-workstation-rows.webp` | https://unsplash.com/photos/office-workspace-with-rows-of-desks-Ugnm0F4e00U |
| `workstations/cubicle-workstations-privacy-screens.webp` | https://unsplash.com/photos/empty-black-rolling-chairs-at-cubicles-2zZp12ChxhU |
| `workstations/collaborative-bench-desks.webp` | https://unsplash.com/photos/chairs-beside-table-zCQsBI7ZltQ |
| `office-desks/minimalist-wooden-desk.webp` | https://unsplash.com/photos/minimalist-interior-featuring-a-wooden-desk-plant-and-window-VRoK8MxTlHY |
| `office-desks/contemporary-desk-setting.webp` | https://unsplash.com/photos/modern-office-with-computers-and-plants-j32x9RlFUkg |
| `office-desks/single-desk-by-window.webp` | https://unsplash.com/photos/turned-off-laptop-computer-on-top-of-brown-wooden-table-VWcPlbHglYc |
| `executive-furniture/executive-desk-wood.webp` | https://unsplash.com/photos/a-desk-with-a-chair-and-a-vase-of-flowers-3HP6_D9hxFY |
| `executive-furniture/executive-cabin-bookshelves.webp` | https://unsplash.com/photos/modern-office-with-desk-and-bookshelves-tayPekiYQZ0 |
| `executive-furniture/executive-cabin-dark.webp` | https://unsplash.com/photos/table-lamp-on-desk-inside-room-lDlU1zbjGQA |
| `executive-furniture/executive-office-window.webp` | https://unsplash.com/photos/elegant-office-with-desk-chair-and-large-window-e2PHzqr3L-0 |
| `conference-tables/boardroom-long-table.webp` | https://unsplash.com/photos/modern-conference-room-with-long-table-and-chairs-HRsi-QzS3zw |
| `conference-tables/oval-meeting-table.webp` | https://unsplash.com/photos/modern-conference-room-with-oval-table-and-chairs-rr12y4qEbps |
| `conference-tables/large-boardroom-white-chairs.webp` | https://unsplash.com/photos/white-and-gray-office-rolling-chairs-bIZJRVBLfOM |
| `conference-tables/wooden-conference-table.webp` | https://unsplash.com/photos/beige-wooden-conference-table-_-KLkj7on_c |
| `conference-tables/meeting-room-long-table.webp` | https://unsplash.com/photos/long-table-with-eiffel-chair-inside-room-ULh0i2txBCY |
| `conference-tables/boardroom-city-view.webp` | https://unsplash.com/photos/empty-conference-room-with-a-panoramic-city-view-at-sunset-wEi2LkDF8LY |
| `ergonomic-seating/mesh-task-chair.webp` | https://unsplash.com/photos/an-office-chair-sitting-on-top-of-a-wooden-desk-TIOGOV5ZQzA |
| `ergonomic-seating/ergonomic-chair-mesh-back.webp` | https://unsplash.com/photos/modern-office-chair-with-yellow-seat-and-mesh-back-144LTaRYmo8 |
| `ergonomic-seating/grey-ergonomic-chair.webp` | https://unsplash.com/photos/a-gray-office-chair-sitting-next-to-a-wooden-table-7mfNpV5eJH0 |
| `ergonomic-seating/executive-task-chair.webp` | https://unsplash.com/photos/gray-leather-office-rolling-armchair-beside-white-wooden-computer-desk-3d4sSUChunA |
| `soft-seating/lounge-chairs-breakout.webp` | https://unsplash.com/photos/black-floor-lamp-on-living-room-sofa-FV3GConVSss |
| `soft-seating/office-lounge-area.webp` | https://unsplash.com/photos/modern-office-lounge-area-with-contemporary-furniture-QVVHV24DA_o |
| `soft-seating/reception-waiting-area.webp` | https://unsplash.com/photos/brown-wooden-table-near-green-plant-cLmOptqvuFQ |
| `soft-seating/reception-sofa-seating.webp` | https://unsplash.com/photos/unknown-person-sitting-on-blue-couch-E7Tzh2TTS6c |
| `storage-solutions/modular-white-cabinets.webp` | https://unsplash.com/photos/a-group-of-white-cabinets-sitting-next-to-a-brick-wall-ZEwENbYEiy4 |
| `storage-solutions/metal-filing-cabinets.webp` | https://unsplash.com/photos/a-room-filled-with-rows-of-filing-cabinets-V-Xc5NC5ciU |
| `storage-solutions/office-lockers.webp` | https://unsplash.com/photos/a-woman-is-opening-a-locker-in-the-hallway-8q1sbddl8hc |
| `storage-solutions/shelving-with-binders.webp` | https://unsplash.com/photos/shelves-filled-with-colorful-binders-and-folders-vT7r4YYbX0w |
| `storage-solutions/metal-locker-cabinet.webp` | https://unsplash.com/photos/gray-metal-locker-on-white-surface-xBxFqxkxGYk |
| `hero/open-office-architectural.webp` | https://unsplash.com/photos/black-and-brown-chairs-and-tables-DyFjxmHt3Es |
| `hero/open-office-workspace.webp` | https://unsplash.com/photos/man-in-blue-dress-shirt-sitting-on-rolling-chair-inside-room-with-monitors-wawEfYdpkag |
| `hero/collaborative-open-office.webp` | https://unsplash.com/photos/three-people-collaborating-in-open-office-U2BI3GMnSSE |
| `hero/glass-corridor-offices.webp` | https://unsplash.com/photos/hallway-between-glass-panel-doors-yWwob8kwOCk |
| `hero/collaborative-lounge.webp` | https://unsplash.com/photos/a-room-with-a-couch-chair-table-and-mirror-walls-_ruJH-BVPbo |
| `hero/glass-meeting-room.webp` | https://unsplash.com/photos/a-glass-walled-meeting-room-with-a-table-and-chairs-fxIcYymZHJg |
| `hero/large-conference-room.webp` | https://unsplash.com/photos/a-large-conference-room-with-a-long-table-and-chairs-bEBLQQPhqi8 |
| `hero/marble-reception-lobby.webp` | https://unsplash.com/photos/modern-lobby-with-marble-reception-desk-and-plants-pt0nGH-NvoA |
| `manufacturing/workshop-metalworking.webp` | https://unsplash.com/photos/selective-focus-photography-of-man-using-angle-grinder-QC1oHW5JVu4 |
| `manufacturing/production-floor.webp` | https://unsplash.com/photos/grayscale-photo-of-a-room-with-chairs-and-tables-VVOAaEBukPY |

Unsplash recommends crediting the photographer where practical. The photo pages above show each photographer's name.

## Replacing illustrative imagery

When authentic SpaceMS product photography is available:

1. Save it in the matching category folder (for example `workstations/`).
2. In `src/data/products.ts`, change the image `src` and set `source: "spacems"`. The "Illustrative image" label then disappears automatically.
