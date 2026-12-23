// Things on the site that wait for the owners' approval (WEBSITE_CHANGE_LIST.md, section D).
// Each one stays hidden until it is switched to true here. Rebuild to publish.

export const approved = {
  /** The 6 client logos: home page and commercial page. */
  clientLogos: false,
  /** "Insured" (trust points, home badge, the "Insured" promise card). */
  insured: false,
  /** "Background-checked" in the trust points. */
  backgroundChecked: false,
  /** Commercial page: the "What we usually clean" task list and "we bring the equipment". */
  commercialTasks: false,
  /** Deep cleans: the "What we clean, room by room" list. */
  deepRoomList: false,
  /** Deep cleans: "no CNY surcharge". */
  noCnySurcharge: false,
  /** Housekeeping: the "Most booked" label on the 3-hour card. */
  mostBooked: false,
};
