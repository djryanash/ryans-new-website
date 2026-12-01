/* ============ Weekend Atlas — activity data ============ */
/* Sample content only. Locations are generic; nothing here is a
   real-world recommendation. */

const TYPE_LABELS = {
  outdoors: "Outdoors",
  food: "Food & drink",
  arts: "Arts & culture",
  slow: "Slow day",
};

const TIME_LABELS = {
  "under-1": "Under 1 hour",
  "1-3": "1–3 hours",
  "half-day": "Half day",
};

const BUDGET_LABELS = {
  free: "Free",
  "under-25": "Under $25",
  "25-plus": "$25+",
};

const ACTIVITIES = [
  {
    id: "sunrise-river-walk",
    title: "Take a sunrise walk along the river",
    type: "outdoors",
    time: "1-3",
    budget: "free",
    location: "Riverside path",
    short: "Catch the soft early light and a quieter version of the riverside you walk past all week.",
    description:
      "Set your alarm once and give the riverside path a chance to feel brand new. In the first hour after sunrise the light is soft, the air is cooler, and the usual jogger crowds have not arrived yet. Pick a stretch of path you have never walked end to end, watch for herons and kingfishers near the waterline, and stop whenever a bridge or bench looks inviting. You will be home by breakfast feeling like the day is longer than usual.",
    know: [
      "Dew on the grass — wear shoes you do not mind getting damp",
      "Bring a thermos of coffee or tea to enjoy at a halfway bench",
      "Check sunrise time the night before so you are not early by an hour",
    ],
  },
  {
    id: "neighborhood-gallery",
    title: "Visit a small neighborhood gallery",
    type: "arts",
    time: "1-3",
    budget: "free",
    location: "Local gallery",
    short: "Forty quiet minutes with a handful of pieces beats three rushed hours at a big museum.",
    description:
      "Find the small gallery in your neighborhood — the one you have walked past a dozen times — and actually go in. Small shows reward slow looking: you can stand in front of a single painting for ten minutes without being in anyone's way. Many local galleries are free, and gallery assistants are usually happy to talk about the artists if you ask a question. Buy the postcard if the show stays with you.",
    know: [
      "Check opening hours online first — small galleries keep quirky schedules",
      "Most shows rotate monthly, so a gallery you skipped may have something new",
      "It is perfectly fine to leave after two rooms; this is a snack-sized art outing",
    ],
  },
  {
    id: "new-pastry-shop",
    title: "Try a new pastry shop",
    type: "food",
    time: "under-1",
    budget: "under-25",
    location: "Neighborhood café",
    short: "One pastry, one seat, no laptop. The easiest upgrade to an ordinary afternoon.",
    description:
      "Pick a bakery or café you have never ordered from and go in with a single mission: one pastry and a drink, eaten there. Sit at the counter or a window seat, not at a table with a laptop. Order the thing you cannot identify from the display case — that is usually the baker's favorite. It takes forty minutes and it resets the whole afternoon.",
    know: [
      "Go mid-morning or mid-afternoon, not at peak hours, and you will get first pick",
      "Cash sometimes moves faster at small bakeries",
      "Ask which item sells out first — that is the one to order",
    ],
  },
  {
    id: "park-picnic",
    title: "Pack a picnic and read in the park",
    type: "slow",
    time: "half-day",
    budget: "under-25",
    location: "City park",
    short: "Sandwiches, a blanket, one fat book. The classic that never actually gets old.",
    description:
      "This is the oldest idea on the list because it is the best one. Assemble simple food the night before — a good sandwich, some fruit, a bag of cookies — and pack it with a blanket and the book you keep meaning to read. Claim a spot under a tree late morning and settle in until the light goes long. No phone timer, no itinerary. You are allowed to nap.",
    know: [
      "A light blanket survives more weather than you think — pack one anyway",
      "Scout for shade before you commit; afternoon sun moves faster than you do",
      "Bring more water than food; food you can run out of, water you should not",
    ],
  },
  {
    id: "farmers-market",
    title: "Browse a weekend farmers' market",
    type: "food",
    time: "1-3",
    budget: "under-25",
    location: "Weekend market square",
    short: "Walk the stalls, taste something, and leave with ingredients you did not plan for.",
    description:
      "Go to the farmers' market without a shopping list. Walk every aisle first, then circle back to the three stalls that tempted you most. Buy one thing you know how to cook and one thing you do not — the vendor at a farm stand will almost always explain what to do with it. Finish with a coffee from the market's own cart and find a curb to sit on.",
    know: [
      "Arrive in the first hour for best produce or the last hour for deals",
      "Bring small bills and a tote bag",
      "Vendors love being asked how to cook something — that is your recipe for the week",
    ],
  },
  {
    id: "photo-walk",
    title: "Take a photo walk on a familiar street",
    type: "outdoors",
    time: "1-3",
    budget: "free",
    location: "Downtown street you know well",
    short: "Same street, new eyes. One hour and one camera rule: details only.",
    description:
      "Take your camera — the phone in your pocket counts — to a street you could walk blindfolded. Your only rule is to photograph details, not the street itself: doorways, signage, reflections in windows, the texture of old brick. Constraining the subject forces you to actually look at a place you usually just pass through. Compare the first photo to the last and you will see the walk on your own face.",
    know: [
      "A self-imposed rule makes it interesting: details only, or no people, or verticals only",
      "Golden hour (the hour before sunset) flatters even the plainest street",
      "Leave the camera screen off until you get home",
    ],
  },
  {
    id: "botanical-garden",
    title: "Visit a botanical garden",
    type: "outdoors",
    time: "1-3",
    budget: "25-plus",
    location: "Botanical garden",
    short: "A few dollars of admission buys acres of quiet and one greenhouse worth remembering.",
    description:
      "Botanical gardens are the most underrated afternoon in any city. Admission buys you hours of slow, shaded walking, usually some kind of glasshouse full of impossible plants, and benches placed for exactly the kind of sitting-and-looking nobody does anymore. Pick one themed area to study properly and let the rest be a stroll. Most gardens have a season peak — ask at the entrance what is blooming today.",
    know: [
      "Ask the front desk what is blooming — they keep a running list",
      "The greenhouse is worth the trip even in bad weather",
      "Tickets usually cost $10–$20, so this fits the $25+ tier with a café stop",
    ],
  },
  {
    id: "tea-flight",
    title: "Make a tasting flight of teas at home",
    type: "slow",
    time: "1-3",
    budget: "under-25",
    location: "At home",
    short: "Three cups, one strong opinion. Host a comparative tasting for an audience of you.",
    description:
      "Buy or gather three teas you own but never drink — ideally one green, one black, one herbal. Brew each with fresh, correctly heated water, then taste them side by side: smell, first sip, finish. Write down nothing except which one wins. Water temperature matters more than people think; boiling water on delicate green tea is the most common way to make a good tea taste bad.",
    know: [
      "Green tea wants water around 80°C; black tea can take a full boil",
      "Rinse your cup between rounds or the tasting becomes a blend",
      "A plain cracker between rounds resets your palate",
    ],
  },
  {
    id: "history-museum",
    title: "Explore a local history museum",
    type: "arts",
    time: "1-3",
    budget: "under-25",
    location: "Local history museum",
    short: "The story of one square mile. Small museums are where the strange artifacts live.",
    description:
      "Every town has a small museum dedicated to its own history, and they are reliably full of things nobody else bothered to keep: the first fire engine, school photos from 1908, a weirdly specific collection of local tools. Give yourself two hours and read the handwritten labels, which are often the best part. Check whether a guided tour is running that day — local guides outrank audio guides every time.",
    know: [
      "Many are closed Mondays and open free one day a month — check online",
      "Ask the docent which artifact is their favorite; the answer is always great",
      "Gift shops at small museums sell hyperlocal mementos for almost nothing",
    ],
  },
  {
    id: "sunset-overlook",
    title: "Watch the sunset from a scenic overlook",
    type: "outdoors",
    time: "under-1",
    budget: "free",
    location: "Scenic overlook",
    short: "The highest-effort-reward ratio on this list. Forty minutes, zero dollars, a full sky.",
    description:
      "Find the closest spot with a wide view — a hill, a river bridge, a rooftop that is genuinely open to you — and arrive twenty minutes before sunset. The good light starts before the sun touches the horizon and continues after, so do not leave early. Bring something warm to drink and one other person, or no one. It costs nothing, takes under an hour, and reliably feels like an actual event.",
    know: [
      "Arrive 20 minutes early; the best color comes before the sun sets",
      "Temperatures drop fast after sundown — a layer makes the difference",
      "Scope out the spot in daylight once if you have never been",
    ],
  },
  {
    id: "library-board-games",
    title: "Borrow a board game from the library",
    type: "slow",
    time: "1-3",
    budget: "free",
    location: "Public library",
    short: "Your library has board games, probably. Free entertainment with a two-week return window.",
    description:
      "A surprising number of public libraries lend board games, puzzles, and even lawn games for a couple of weeks. Ask at the desk — it is often the least-advertised thing they do — pick a two-player game if it is just you and one partner, and take it home for a slow afternoon. If your library does not lend them, most have tables where you can play on the spot.",
    know: [
      "Ask staff rather than searching the catalog; game lending is often desk-knowledge",
      "Count the pieces before you return it — libraries appreciate it",
      "A two-player game gets far more use than a four-player one",
    ],
  },
  {
    id: "pottery-workshop",
    title: "Try a beginner-friendly pottery workshop",
    type: "arts",
    time: "half-day",
    budget: "25-plus",
    location: "Community arts studio",
    short: "One messy, wonderful afternoon with clay. Everyone goes home with a lopsided bowl.",
    description:
      "Community studios run one-session wheel or hand-building workshops for exactly this purpose: no commitment, all materials included, and a teacher whose job is to lower the stakes. Expect to be bad at it in a fun way. The lopsided bowl you keep is better than any souvenir, and firing-and-glaze pickup a few weeks later gives you a reason to go back to the same neighborhood.",
    know: [
      "Wear clothes you can ruin, keep nails short, remove rings",
      "Book ahead — weekend beginner sessions fill weeks in advance",
      "Your piece will be ready 2–4 weeks later; the pickup trip is part of it",
    ],
  },
  {
    id: "bike-trail-loop",
    title: "Rent bikes and ride a trail loop",
    type: "outdoors",
    time: "1-3",
    budget: "25-plus",
    location: "Shared-use trail",
    short: "A rented bike turns a flat afternoon into ten kilometers of moving views.",
    description:
      "Rent a bike from a local shop or bike-share and pick a marked loop trail — between 10 and 20 kilometers for a comfortable afternoon. Rails-to-trails paths are ideal: flat, paved, car-free, and dotted with towns every few miles for snack stops. Bring the bike back, then eat the largest dinner of your week. The rental makes this a $25+ outing; a friend with a spare bike makes it not.",
    know: [
      "Book rentals ahead on warm weekend afternoons",
      "Adjust the saddle before you set off — your knees will notice",
      "Loop routes beat out-and-back for morale",
    ],
  },
  {
    id: "bookstore-browse",
    title: "Get lost in a used bookstore",
    type: "arts",
    time: "1-3",
    budget: "under-25",
    location: "Used bookstore",
    short: "Wander the stacks, follow one strange shelf, leave with a $6 paperback and a story.",
    description:
      "Used bookstores are browsable the way the internet is not: no search bar, no algorithm, just shelves ordered by someone with mysterious taste. Work through one section slowly, pull whatever has an interesting spine, and read the first page standing up. Set a soft budget — say $10 — and stick to it. Many stores credit books you trade in, so a visit can start at the shop and continue in your own shelves at home.",
    know: [
      "Give yourself one hour beyond the section you came for",
      "Old paperbacks sometimes have wonderful inscriptions — read the flyleaves",
      "Ask the bookseller their favorite under-appreciated book",
    ],
  },
  {
    id: "home-bread-baking",
    title: "Bake a loaf of bread you can be proud of",
    type: "slow",
    time: "half-day",
    budget: "under-25",
    location: "At home",
    short: "An afternoon where the main activity is waiting, and the payoff is warm bread.",
    description:
      "A no-knead loaf is a half-day project made mostly of patience: twenty minutes of mixing in the morning, a long rise while you do whatever else, then a bake that fills the whole house with the smell. Use a Dutch oven if you have one — it is the single biggest trick for a crackly crust. Slice it while warm with butter and salt and you will not accept bread from a store again for weeks.",
    know: [
      "A kitchen scale matters more than any other equipment for bread",
      "Rising dough is forgiving: a cool room just means a slower, tastier rise",
      "Let the loaf cool 30 minutes before cutting, or it will be gummy — this is the hard part",
    ],
  },
];
