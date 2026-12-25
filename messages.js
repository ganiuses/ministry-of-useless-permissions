// The Ministry of Useless Permissions — Official Content File
// Data format strictly follows CONTRACT.md Section 4.

// 1. Short display label for each of the four request buttons.
const REQUESTS = {
  biscuit: "One More Biscuit",
  nap: "Emergency Nap",
  alarm: "Ignoring the Alarm",
  socks: "Socks to Bed"
};

// 2. One multiple-choice question per request (no typed answers).
const QUESTIONS = {
  biscuit: {
    text: "Where are the crumbs from your previous biscuit?",
    options: [
      "Safely contained on a saucer.",
      "Scattered across important papers.",
      "What previous biscuit? No comment."
    ]
  },
  nap: {
    text: "How urgently do your eyelids require closure?",
    options: [
      "I blinked and saw tomorrow.",
      "My chair just looked like a bed.",
      "I forgot why I opened this drawer."
    ]
  },
  alarm: {
    text: "Which method was used to ignore the alarm?",
    options: [
      "I pressed snooze with calm dignity.",
      "I stared at the ceiling until it stopped.",
      "I told the clock I was still thinking."
    ]
  },
  socks: {
    text: "Describe the current condition of these socks.",
    options: [
      "Fresh from the drawer, fully matched.",
      "Slightly stretched, still loyal.",
      "One striped, one plain. Both confident."
    ]
  }
};

// 3. Pools of funny verdict messages per request and outcome.
const MESSAGES = {
  biscuit: {
    approved: [
      "Granted. Eat it directly over the plate to prevent a crumb emergency.",
      "Approved for one biscuit only. Dipping in tea must not exceed four seconds.",
      "Permission issued. Keep the tin lid closed so the others stay calm.",
      "Cleared. Your crumb record is surprisingly tidy for this time of day.",
      "You may take one square biscuit. Round ones require a higher officer.",
      "Temporary licence signed. Do not make eye contact with the biscuit jar.",
      "Approved. The Ministry prefers you chew quietly during office hours.",
      "One biscuit authorised. Brush all evidence off the keyboard afterward.",
      "Cleared on a strict basis: no broken halves counted as a single unit.",
      "Granted. The night pigeon confirms your saucer is clean and ready."
    ],
    rejected: [
      "Denied. Your crumb history is still under review by Floor Four.",
      "Refused. Three loose crumbs were detected near the kettle at noon.",
      "Rejected. The biscuit tin has already filed a formal complaint today.",
      "No. Opening the wrapper quietly does not avoid our notice.",
      "Denied. You claimed the last broken piece did not count as a biscuit.",
      "Refused. Tea levels are too low to support another dry biscuit safely.",
      "Rejected. Our inspector found biscuit dust on your left sleeve.",
      "Not approved. Step away from the pantry until your paperwork dries.",
      "Denied. Your daily quota ended when the jar lid made that loud click.",
      "Refused. A second biscuit today would upset the breakroom calendar."
    ]
  },
  nap: {
    approved: [
      "Granted. Lie down immediately before your thoughts fold into paper.",
      "Approved for twenty minutes. Exceeding this limit triggers a bell.",
      "Permission signed. One pillow is authorised; two requires a witness.",
      "Cleared. Your desk chair is officially unfit for upright duty today.",
      "You may close your eyes. Keep one ear tuned for the kettle whistle.",
      "Temporary rest permit issued. Please snore at a polite, indoor volume.",
      "Approved. The Ministry has postponed your remaining emails to Tuesday.",
      "Granted. Turn your phone face down so the notifications stay asleep.",
      "Cleared. Blankets may be pulled up to the chin, but not above the nose.",
      "Authorised. A trained pigeon will tap the window when time is up."
    ],
    rejected: [
      "Denied. The sofa cushions are currently occupied by official files.",
      "Refused. Your last quick ten minutes lasted until the streetlights.",
      "Rejected. Closing your eyes while standing up still counts as a nap.",
      "No. The afternoon sunbeam on your rug is classified as a hazard.",
      "Denied. Blinking slowly during meetings is not a recognised licence.",
      "Refused. The Ministry suspects you will wake up forgetting the year.",
      "Rejected. Your pillow failed its morning fluffiness inspection.",
      "Not approved. Please resume staring firmly at your nearest spreadsheet.",
      "Denied. Horizontal status is blocked until your mug is empty.",
      "Refused. Blanket use before sunset requires an emergency weather form."
    ]
  },
  alarm: {
    approved: [
      "Granted. Let the alarm ring once more to keep its spirit humble.",
      "Approved. You may ignore the first buzz, but not the stern third one.",
      "Permission issued. Morning has been delayed by nine official minutes.",
      "Cleared. The clock was clearly being too loud for this early hour.",
      "One snooze authorised. Press the button gently so it feels respected.",
      "Granted. Your blanket currently holds temporary custody of your shift.",
      "Approved. Even the Ministry roster agrees today started too soon.",
      "Cleared. You may pretend the alarm belongs to the neighbour's flat.",
      "Temporary pardon signed. Turn the screen away and face the wall.",
      "Authorised. The morning pigeon has also chosen to stay under its wing."
    ],
    rejected: [
      "Denied. Seven snoozes in a row breaks official clock rules.",
      "Refused. The alarm has requested backup from the hallway doorbell.",
      "Rejected. Pulling the pillow over your ears voids your morning pass.",
      "No. Promising five more minutes is not accepted at this desk.",
      "Denied. Our listening post heard the phone slide under the mattress.",
      "Refused. Morning duties begin when the toaster starts to expect you.",
      "Rejected. The clock reports you stared back with zero regret.",
      "Not approved. Pretending to be asleep fools neither the cat nor us.",
      "Denied. Your snooze button is worn down to a shiny smooth oval.",
      "Refused. Ignoring this ring triggers our backup kitchen timer squad."
    ]
  },
  socks: {
    approved: [
      "Granted. Wear both socks, provided the left one stays on the left.",
      "Approved. Stripes and dots may mix tonight under special unity rules.",
      "Permission issued. Keep the elastic tight so neither sock escapes.",
      "Cleared. Cold floors remain a serious problem after nine o'clock.",
      "You may wear wool socks, if you avoid sliding down the hallway.",
      "Temporary permit signed. Loose threads must be trimmed before sleep.",
      "Approved. Your mismatched pair has passed the quiet bedroom review.",
      "Granted. One thick sock is legal only when the other is missing.",
      "Cleared. The blanket welcomes socks that arrived directly from laundry.",
      "Authorised. Even our sternest night clerk wears fleece socks on duty."
    ],
    rejected: [
      "Denied. Wearing unmatched socks in bed confuses the night clerks.",
      "Refused. That sock heel slipped halfway past the cuff hours ago.",
      "Rejected. Socks with visible floor dust must wait by the laundry bin.",
      "No. Thick winter socks under a summer blanket break safety code 4B.",
      "Denied. The single sock missing since Tuesday is still unaccounted for.",
      "Refused. Your left sock shows signs of unapproved heel thinning.",
      "Rejected. Folding the top cuff down does not hide its bright colour.",
      "Not approved. Please leave both socks in the basket until wash day.",
      "Denied. Our fabric inspector flagged excessive lint in the toe area.",
      "Refused. Socks worn inside out are restricted to daytime emergencies."
    ]
  }
};

// 4. Funny status lines cycled during the 10-second pigeon queue.
const QUEUE_LINES = [
  "Logging your application into the heavy green binder.",
  "Checking your form for coffee rings and folded corners.",
  "Forwarding your request down the hall on a squeaky trolley.",
  "Waiting for the clerk to finish counting paperclips by size.",
  "Printing your summary on slightly damp recycled paper.",
  "Scanning your file with a very tired desk lamp.",
  "Handing the folder to a pigeon with reading glasses.",
  "The pigeon has paused to inspect a shiny staple.",
  "Consulting the dusty binder marked Tiny Matters, 1998.",
  "A senior owl is cross-checking your punctuation choices.",
  "Dipping the big brass rubber stamp in emergency red ink.",
  "Three departments are arguing over which drawer this enters.",
  "Testing your request's echo inside an empty tea tin.",
  "Waking the Chief Stamp Officer from a chair-shaped slumber.",
  "Lowering the verdict by twine directly onto your desk."
];

// 5. Silly official nicknames assigned to the applicant.
const NICKNAMES = [
  "Captain Turnip",
  "Inspector Spoon",
  "Major Teabag",
  "Deputy Cushion",
  "Baron Staple",
  "Marshal Toast",
  "Admiral Paperclip",
  "Sergeant Pebble",
  "Director Kettle",
  "Warden Pancake",
  "Colonel Slipper",
  "Judge Muffin",
  "Keeper Blanket",
  "Manager Mug",
  "Sheriff Noodle",
  "Pilot Umbrella",
  "Ranger Potato",
  "Officer Waffle",
  "Agent Saucer",
  "Clerk Puddle"
];
