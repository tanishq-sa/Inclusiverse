export const samavesham = {
  name: "समावेशम्",
  dates: "5–6 December 2026",
  campus: "CHRIST University, Pune Lavasa Campus",
  venue: "Smart Room, Central Block",
  tagline: "Where Every Difference Finds a Place to Belong",
  poster: "/samavesham-poster.jpg",
  promotionEndsAt: Date.parse("2026-12-07T00:00:00+05:30"),
};

export const samaveshamItinerary = [
  {
    day: "Day 1",
    date: "Saturday, 5 December 2026",
    activities: [
      ["11:30 AM", "Arrival at Hostels"],
      ["12:00 PM", "Arrival at Campus"],
      ["12:30 PM", "Lunch Break"],
      ["1:30 PM", "Inaugural Ceremony"],
      ["2:30 PM", "Panel Discussion"],
      ["3:30 PM", "Art & Creative Competition"],
      ["4:15 PM", "High Tea Break"],
      ["5:00 PM", "Unified Sports Session"],
      ["7:30 PM", "Dinner Break"],
      ["8:30 PM", "Bonfire"],
      ["10:00 PM", "Back to Accommodation"],
    ],
  },
  {
    day: "Day 2",
    date: "Sunday, 6 December 2026",
    activities: [
      ["7:15 AM", "Arrival at Campus"],
      ["7:30 AM", "Yoga"],
      ["8:30 AM", "Breakfast"],
      ["9:30 AM", "Back to Accommodation"],
      ["10:30 AM", "Return to Campus"],
      ["10:45 AM", "Session by Gunavathi Ma’am"],
      ["11:45 AM", "Lunch"],
      ["1:00 PM", "Valedictory Ceremony"],
      ["2:30 PM", "Departure"],
    ],
  },
] as const;
