/**
 * Room inventory for The Lavish Haven.
 *
 * The seven room types, their names, sizes, beds and photos follow the
 * hotel's Booking.com listing (https://www.booking.com/hotel/lk/the-lavish-haven.en-gb.html),
 * checked room by room on 16 Dec 2026: each room shows the photos Booking.com
 * shows for that room type. Update this file when the inventory changes;
 * every room component reads from it.
 *
 * The image folder names under /images/rooms predate that check and do not
 * name the room they now belong to; go by this file, not the folder names.
 */

export type Floor = "Ground floor" | "First floor";

export interface RoomImage {
  src: string;
  alt: string;
}

export interface Room {
  slug: string;
  name: string;
  shortName: string;
  floor: Floor;
  sizeSqm: number;
  /** Plain-language bed configuration as published on the listing. */
  beds: string;
  /** "Double", "Family" or "Suite", as categorised on the listing. */
  category: "Double" | "Family" | "Suite";
  views: string[];
  outdoor: string;
  features: string[];
  description: string;
  images: RoomImage[];
  /** True when the photo pairing to this type is an editorial match, not confirmed. */
  photoMatchUnconfirmed?: boolean;
}

const COMMON_FEATURES = [
  "Air conditioning and ceiling fan",
  "Private bathroom with walk-in shower",
  "Free Wi-Fi",
  "Minibar and bottled water",
  "Desk and seating area",
  "Wardrobe and safety deposit box",
  "Electric kettle",
  "Hairdryer",
  "Toiletries with handmade, natural fragrances",
  "Daily housekeeping and fresh bed linen",
  "Complimentary breakfast, cooked to order",
];

export const ROOMS: Room[] = [
  {
    slug: "deluxe-king-patio-pool-view",
    name: "Deluxe King Room with Private Patio & Pool View",
    shortName: "Deluxe King, Patio & Pool View",
    floor: "Ground floor",
    sizeSqm: 39,
    beds: "1 king bed",
    category: "Double",
    views: ["Pool", "Garden"],
    outdoor: "Private patio",
    features: COMMON_FEATURES,
    description:
      "A ground-floor king room with a polished concrete feature wall, a writing desk and a blue palm-print runner across a wide king bed. Timber doors open onto your own patio, screened by potted palms and greenery, with the pool a few steps away.",
    images: [
      { src: "/images/rooms/family-junior-suite/bed-garden-window.webp", alt: "King bed with blue palm-print runner beside a window and open shelves" },
      { src: "/images/rooms/family-junior-suite/bed-desk.webp", alt: "King bed, desk and chair against a concrete feature wall with a painting" },
      { src: "/images/rooms/family-junior-suite/bed-patio-doors.webp", alt: "King bed with blue runner and timber doors to a private patio" },
      { src: "/images/rooms/family-junior-suite/bed-front.webp", alt: "King bed with palm-print cushions and a tall mirror" },
      { src: "/images/rooms/family-junior-suite/patio-plants.webp", alt: "Private patio with potted plants and seating" },
      { src: "/images/rooms/family-junior-suite/patio-palms.webp", alt: "Patio seating beneath coconut palms" },
      { src: "/images/rooms/family-suite-patio/patio-pool.webp", alt: "Ground-floor patio with chairs beside the pool" },
    ],
  },
  {
    slug: "deluxe-king-balcony-garden-view",
    name: "Deluxe King Room with Private Balcony & Garden View",
    shortName: "Deluxe King, Balcony & Garden View",
    floor: "First floor",
    sizeSqm: 43,
    beds: "1 king bed",
    category: "Double",
    views: ["Garden"],
    outdoor: "Private balcony",
    features: COMMON_FEATURES,
    description:
      "Up on the first floor, a bright king room with soft grey cushions, a timber headboard and a little artwork above the desk. The balcony looks out into the treetops and over the village roofs, a quiet place for the first coffee of the day.",
    images: [
      { src: "/images/rooms/more/king-room-balcony-light.webp", alt: "King bed with grey cushions and open doors to a sunny balcony" },
      { src: "/images/rooms/more/king-room-art.webp", alt: "King room with artwork, wall shelf and timber desk" },
      { src: "/images/rooms/more/balcony-rooftops.webp", alt: "Balcony with seating looking over palms and village rooftops" },
    ],
  },
  {
    slug: "family-suite-patio",
    name: "Family Suite with Patio",
    shortName: "Family Suite, Patio",
    floor: "Ground floor",
    sizeSqm: 56,
    beds: "1 king bed and 1 sofa bed",
    category: "Family",
    views: ["Garden", "Pool"],
    outdoor: "Private patio",
    features: COMMON_FEATURES,
    description:
      "A ground-floor suite with a king bed against a textured concrete wall, a sofa bed for a third guest and a desk by the window. Outside, the patio sits among planting at the edge of the pool.",
    images: [
      { src: "/images/rooms/family-suite-patio/patio-pool.webp", alt: "Private patio with chairs looking onto the pool" },
      { src: "/images/rooms/king-patio-pool/bed-and-door.webp", alt: "King bed with blue runner beside a timber door and bedside shelf" },
      { src: "/images/rooms/king-patio-pool/desk-corner.webp", alt: "Writing desk and chair in the corner of the suite" },
      { src: "/images/rooms/king-patio-pool/bed-garden-window.webp", alt: "King bed with blue palm-print runner beside a window onto the garden" },
      { src: "/images/rooms/king-patio-pool/bed-feature-wall.webp", alt: "King bed against a textured concrete feature wall" },
    ],
  },
  {
    slug: "deluxe-family-studio-two-balconies",
    name: "Deluxe Family Studio with 2 Private Balconies, Pool & Garden Views",
    shortName: "Deluxe Family Studio, 2 Balconies",
    floor: "First floor",
    sizeSqm: 78,
    beds: "1 king bed and 1 double bed",
    category: "Family",
    views: ["Garden", "Pool"],
    outdoor: "Two private balconies",
    features: COMMON_FEATURES,
    description:
      "A wide first-floor studio with two beds side by side beneath a high gabled ceiling, a stone feature wall and a desk by the doors. Two balconies, one over the pool and one into the garden, give everyone their own corner of the morning.",
    images: [
      { src: "/images/rooms/family-suite-balcony/two-beds-front.webp", alt: "Two beds with blue palm-print runners beneath a gabled ceiling" },
      { src: "/images/rooms/family-suite-balcony/bed-detail.webp", alt: "Bed with blue runner beside a stone feature wall and painting" },
      { src: "/images/rooms/family-suite-balcony/two-beds-balcony.webp", alt: "Family studio with two beds and doors to a balcony" },
      { src: "/images/rooms/family-suite-balcony/two-beds-desk.webp", alt: "Family studio with desk and balcony doors" },
      { src: "/images/rooms/family-suite-balcony/two-beds-stone-wall.webp", alt: "Two beds beside a stone feature wall" },
      { src: "/images/rooms/family-suite-balcony/bathroom.webp", alt: "Dark-stone bathroom with shower column" },
    ],
  },
  {
    slug: "family-junior-suite-patio-kitchenette",
    name: "Family Junior Suite with Private Patio and Kitchenette",
    shortName: "Family Junior Suite, Patio & Kitchenette",
    floor: "Ground floor",
    sizeSqm: 39,
    beds: "1 king bed and 1 double bed",
    category: "Family",
    views: ["Garden", "Pool"],
    outdoor: "Private patio",
    features: ["Kitchenette", ...COMMON_FEATURES],
    description:
      "Two beds beneath one high ceiling, a stone feature wall and a kitchenette with its own little dining table, for a small family who like a bit of independence. The patio opens straight onto the planting beside the pool.",
    images: [
      { src: "/images/rooms/family-suite-patio/patio-pool-wide.webp", alt: "Ground-floor patio and planting beside the pool" },
      { src: "/images/rooms/family-suite-patio/two-beds-wide.webp", alt: "Junior suite with two beds, desk and large windows" },
      { src: "/images/rooms/family-suite-patio/bed-detail.webp", alt: "Bed linen and blue cushions against a stone wall" },
      { src: "/images/rooms/family-suite-patio/two-beds-window.webp", alt: "Two beds with blue runners beside a window" },
      { src: "/images/rooms/family-suite-patio/patio-pool.webp", alt: "Private patio with chairs looking onto the pool" },
      { src: "/images/rooms/king-kitchen/kitchen-dining.webp", alt: "Kitchenette with a white dining table and chairs" },
    ],
  },
  {
    slug: "two-bedroom-suite",
    name: "Two-Bedroom Suite",
    shortName: "Two-Bedroom Suite",
    floor: "First floor",
    sizeSqm: 93,
    beds: "2 king beds and 1 sofa bed",
    category: "Suite",
    views: ["Garden", "Pool"],
    outdoor: "Private balcony",
    features: ["Living room", "Two bathrooms", ...COMMON_FEATURES],
    description:
      "The largest space in the house: two bedrooms, each with a king bed, a living room with a sofa bed for a fifth guest, and two bathrooms, so nobody waits for the shower. Grey linen, timber headboards and a long concrete shelf keep it calm, and the balcony looks over the garden and pool.",
    images: [
      { src: "/images/rooms/king-balcony-pool/bed-front.webp", alt: "King bed with grey cushions, a timber headboard and a wall shelf" },
      { src: "/images/rooms/king-balcony-pool/bed-balcony-doors.webp", alt: "King bed beneath a high timber ceiling, with doors open to the balcony" },
      { src: "/images/rooms/king-balcony-pool/bed-grey-pillows.webp", alt: "King bed with grey pillows beneath a vaulted ceiling" },
      { src: "/images/rooms/king-balcony-pool/bed-shelf.webp", alt: "Bed and concrete wall shelf" },
      { src: "/images/rooms/king-balcony-pool/balcony-pool-view.webp", alt: "Covered balcony with chairs looking down onto the pool" },
      { src: "/images/rooms/king-balcony-pool/bathroom.webp", alt: "Wood-panelled bathroom with walk-in shower" },
    ],
    // Booking.com shows the first photo for this suite; the rest are the same room from the same shoot.
    photoMatchUnconfirmed: true,
  },
  {
    slug: "family-suite-balcony-pool-garden-views",
    name: "Family Suite with Private Balcony, Pool & Garden Views",
    shortName: "Family Suite, Balcony",
    floor: "First floor",
    sizeSqm: 79,
    beds: "1 king bed and 1 sofa bed",
    category: "Family",
    views: ["Garden", "Pool"],
    outdoor: "Private balcony",
    features: COMMON_FEATURES,
    description:
      "The most atmospheric room at the Haven. A timber staircase climbs from the main bedroom to a mezzanine beneath the roof, and in the evening the walls glow warm in the lantern light. Doors open from the bedroom onto a balcony over the garden and pool.",
    images: [
      { src: "/images/rooms/two-bedroom-suite/stairs-mezzanine.webp", alt: "Timber staircase rising to a mezzanine above the bedroom" },
      { src: "/images/rooms/two-bedroom-suite/stairs-wide.webp", alt: "Bedroom with timber staircase and coat stand" },
      { src: "/images/rooms/two-bedroom-suite/mezzanine-bed.webp", alt: "Bed on the mezzanine beneath a dark timber ceiling" },
      { src: "/images/rooms/two-bedroom-suite/bed-mezzanine.webp", alt: "King bed beneath the timber mezzanine" },
      { src: "/images/rooms/two-bedroom-suite/second-bedroom.webp", alt: "Bed in lantern light with warm, textured walls" },
    ],
  },
];

export function getRoom(slug: string): Room | undefined {
  return ROOMS.find((r) => r.slug === slug);
}

export const ROOM_SELECT_OPTIONS = ROOMS.map((r) => ({ value: r.slug, label: r.name }));
