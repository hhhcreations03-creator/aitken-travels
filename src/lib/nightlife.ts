/**
 * Party spots: which bar or club has the party in and around Ahangama, night by night, as listed by the hotel team
 * (Dec 2026). Party nights move with the season, so check with the team
 * before changing this.
 */
export interface NightVenue {
  name: string;
  /** Village, when the team gave one. */
  place?: string;
  /** What's on, when it is more than a night out. */
  note?: string;
}

export interface NightOut {
  day: string;
  venues: NightVenue[];
}

export const NIGHTLIFE: NightOut[] = [
  { day: "Monday", venues: [{ name: "Crust", place: "Ahangama" }] },
  { day: "Tuesday", venues: [{ name: "Ivy", place: "Ahangama", note: "Karaoke" }] },
  { day: "Wednesday", venues: [{ name: "Doctor's House", place: "Madiha" }] },
  { day: "Thursday", venues: [{ name: "Lamana", place: "Ahangama" }, { name: "Hakuna Matata", place: "Ahangama" }] },
  { day: "Friday", venues: [{ name: "Trax" }, { name: "Yin Yang", place: "Ahangama" }] },
  { day: "Saturday", venues: [{ name: "Doctor's House", place: "Madiha" }, { name: "Secret Pearl Bar", note: "Jungle party" }] },
  { day: "Sunday", venues: [{ name: "Lamana", place: "Ahangama" }, { name: "Hakuna Matata", place: "Ahangama" }] },
];
