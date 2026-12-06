/** All copy for Lantern Line. Invented operator; the cities are real, the trains are not. */
export const content = {
  nav: [
    { label: "Tonight", hash: "tonight" },
    { label: "Cabins", hash: "cabins" },
    { label: "Routes", hash: "routes" },
    { label: "On board", hash: "on-board" },
  ],
  action: "Book a cabin",
  hero: {
    title: "Sleeper trains from Hamburg",
    lead: "Five overnight trains leave Hamburg Hbf every evening for Stockholm, Vienna, Zurich, Paris and Kraków. Board after dinner, sleep in a proper bed, wake up in another country.",
    fact: "Cabins from €69 a person, breakfast included.",
    secondary: "See the routes",
  },
  board: {
    title: "Departures, Hamburg Hbf",
    columns: ["Time", "Destination", "Platform", "Status"],
    rows: [
      { time: "21:04", to: "STOCKHOLM C", platform: "7", status: ["BOARDING", "ON TIME"] },
      { time: "21:38", to: "WIEN HBF", platform: "11", status: ["ON TIME"] },
      { time: "22:10", to: "ZURICH HB", platform: "8", status: ["ON TIME"] },
      { time: "22:46", to: "PARIS NORD", platform: "12", status: ["ON TIME"] },
      { time: "23:15", to: "KRAKOW GL", platform: "5", status: ["ON TIME"] },
    ],
    note: "A typical evening. The live board on the platform is the one to trust.",
  },
  cabins: {
    title: "Cabins",
    intro:
      "Every price is per person, one way, with sheets, a pillow and breakfast. Doors lock from the inside; cabins are sold whole to groups that book together.",
    items: [
      {
        name: "Couchette",
        berths: "6 berths",
        price: "€69",
        detail:
          "Bunk with a mattress and bedding in a shared compartment. Women-only compartments on every train.",
      },
      {
        name: "Sleeper",
        berths: "2 or 3 berths",
        price: "€129",
        detail:
          "Real beds, a washbasin, a reading light each, and a small table for the morning coffee.",
      },
      {
        name: "Sleeper with shower",
        berths: "1 or 2 berths",
        price: "€219",
        detail: "Your own shower and toilet, a wider lower bed and breakfast served in the cabin.",
      },
    ],
  },
  routes: {
    title: "Routes and times",
    intro: "All trains run every night of the year. Times are for the summer timetable.",
    list: [
      {
        to: "Stockholm",
        depart: "21:04",
        arrive: "09:52",
        stops: ["Hamburg", "Copenhagen", "Malmö", "Stockholm"],
      },
      {
        to: "Vienna",
        depart: "21:38",
        arrive: "08:15",
        stops: ["Hamburg", "Hannover", "Nuremberg", "Linz", "Vienna"],
      },
      {
        to: "Zurich",
        depart: "22:10",
        arrive: "07:41",
        stops: ["Hamburg", "Frankfurt", "Basel", "Zurich"],
      },
      {
        to: "Paris",
        depart: "22:46",
        arrive: "07:58",
        stops: ["Hamburg", "Cologne", "Brussels", "Paris"],
      },
      {
        to: "Kraków",
        depart: "23:15",
        arrive: "09:30",
        stops: ["Hamburg", "Berlin", "Wrocław", "Kraków"],
      },
    ],
  },
  book: {
    title: "Book a cabin",
    intro:
      "Pick a train and a cabin. Your ticket appears here; on the night, show it on your phone.",
    fields: { route: "Train", date: "Date", cabin: "Cabin", travellers: "Travellers" },
    submit: "Book a cabin",
    sending: "Booking…",
    ticketHint: "Drag the stub to tear it off, the way the conductor would.",
    again: "Book another trip",
  },
  onBoard: {
    title: "On board",
    items: [
      {
        q: "When can I board?",
        a: "Forty minutes before departure. Your cabin is made up and ready.",
      },
      {
        q: "Is there food?",
        a: "A bistro car serves dinner until midnight. Breakfast comes to your cabin or couchette half an hour before arrival.",
      },
      {
        q: "Luggage, bikes and pets?",
        a: "Two bags each, stowed under the lower berth. Bikes ride in the last carriage for €15. Small dogs travel free in sleepers booked whole.",
      },
      {
        q: "What if the train is late?",
        a: "More than an hour late, you get 25% back. More than two hours, 50%. You don't need to ask; it is refunded automatically.",
      },
    ],
  },
  footer: {
    legal: "© 2026 Lantern Line",
    contact: "help@lanternline.example",
  },
} as const;
