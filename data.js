// Content for the app. Edit freely: tasks and cards are plain objects.
// Task timing:
//   week: N  -> due by gestational week N (date computed from the due date)
//   day:  N  -> due N days after birth (uses birth date if set, else due date)
// who: "both" | "a" | "b"  (names set in Settings)

window.TASKS = [
  // ---- Before birth ----
  { id: "carseat", week: 34, who: "a", cat: "Gear", title: "Install the car seat and get it checked",
    note: "Rear-facing. Find a free certified technician at cert.safekids.org. Most hospitals will not discharge without one." },
  { id: "sleepspace", week: 34, who: "both", cat: "Gear", title: "Set up the baby's sleep space",
    note: "Crib or bassinet with a firm, flat mattress and a fitted sheet. Nothing else in it." },
  { id: "preregister", week: 34, who: "b", cat: "Hospital", title: "Pre-register at the hospital",
    note: "Usually an online form. Saves time at check-in when she is in labor." },
  { id: "route", week: 34, who: "a", cat: "Hospital", title: "Learn the route, parking, and after-hours entrance",
    note: "Do a test drive. Know which door to use at 3am." },
  { id: "pediatrician", week: 34, who: "both", cat: "Health", title: "Choose a pediatrician",
    note: "Confirm they take your insurance and new patients. The hospital will ask for their name." },
  { id: "askob", week: 34, who: "both", cat: "Health", title: "Ask the OB: when to call, when to come in, after-hours number",
    note: "Their rules beat any generic rule. Write the answers in the Know tab notes or a custom task." },
  { id: "diapers", week: 35, who: "a", cat: "Gear", title: "Buy diapers (newborn + size 1), wipes, diaper cream", note: "" },
  { id: "clothes", week: 35, who: "b", cat: "Gear", title: "Wash 6 to 8 sleepers, swaddles, burp cloths", note: "Zip-ups beat snaps at night." },
  { id: "feeding", week: 35, who: "b", cat: "Gear", title: "Feeding supplies",
    note: "Breastfeeding: nursing pads, nipple cream, a couple of bottles as backup. Formula: bottles, formula, a bottle brush." },
  { id: "leave", week: 34, who: "both", cat: "Admin", title: "Tell both employers your leave dates (CA asks for 30 days' notice)",
    note: "California job-protected leave: she gets up to 4 months of Pregnancy Disability Leave, then each of you can get up to 12 weeks of CFRA bonding leave (needs 1+ year at a company with 5+ employees). See the California leave card." },
  { id: "casdi", week: 34, who: "both", cat: "Admin", title: "Check paystubs for \"CASDI\" and estimate your pay with the EDD calculator",
    note: "CASDI on a paystub means you pay into California's disability and Paid Family Leave programs. If an out-of-state employer doesn't withhold it, ask HR what applies instead." },
  { id: "sdiclaim", week: 36, who: "b", cat: "Admin", title: "Her: file the State Disability Insurance claim when she stops work",
    note: "Pays up to 4 weeks before the due date. File on SDI Online, then her OB completes Part B using the receipt number. The first 7 days are unpaid. File within 49 days of stopping work." },
  { id: "insurance", week: 35, who: "a", cat: "Admin", title: "Find out the deadline to add the baby to insurance",
    note: "Often 30 days after birth. Add a reminder for it." },
  { id: "gbs", week: 36, who: "b", cat: "Health", title: "Group B strep test (OB does this around 36 to 37 weeks)",
    note: "Just confirm it is scheduled." },
  { id: "bags", week: 36, who: "both", cat: "Hospital", title: "Pack hospital bags (hers, yours, baby's)",
    note: "See the Hospital bag card in the Know tab." },
  { id: "contacts", week: 36, who: "a", cat: "Hospital", title: "Save key numbers in both phones",
    note: "OB after-hours line, Labor and Delivery, pediatrician, backup driver, whoever is watching the house or pets." },
  { id: "petsplan", week: 36, who: "a", cat: "Home", title: "Plan for the house, pets, or other kids during the hospital stay", note: "" },
  { id: "meals", week: 36, who: "a", cat: "Home", title: "Freeze 8 to 10 easy meals or set up a meal train", note: "" },
  { id: "recoverykit", week: 36, who: "b", cat: "Health", title: "Postpartum recovery kit for her",
    note: "Heavy pads, peri bottle, stool softener (ask OB), comfortable high-waist underwear, nursing tops, water bottle with straw." },
  { id: "nameshortlist", week: 35, who: "both", cat: "Us", title: "Baby names: each write a list, then agree on a shortlist",
    note: "Have both a boy and a girl list if you don't know the sex. Say each one out loud with your last name." },
  { id: "namefinal", week: 38, who: "both", cat: "Us", title: "Baby names: narrow to 1 or 2 finalists and check the spelling",
    note: "The hospital fills in the birth certificate before you go home. In California you can leave the name blank and add it later with a Supplemental Name Report, but it's simpler to have it ready. Some couples wait to meet the baby before choosing between finalists." },
  { id: "birthprefs", week: 37, who: "both", cat: "Hospital", title: "Write one page of birth preferences and talk it through",
    note: "Pain relief, who is in the room, skin-to-skin, feeding plan. Keep it flexible." },
  { id: "helpplan", week: 37, who: "both", cat: "Home", title: "Agree on a visitor plan and who helps in the first 2 weeks", note: "" },
  { id: "tracker", week: 37, who: "a", cat: "Home", title: "Pick how you'll track feeds and diapers (app or paper)",
    note: "The pediatrician will ask. Any free app works." },
  { id: "carready", week: 37, who: "a", cat: "Hospital", title: "Car ready: gas, charger cable, towel on the seat, bags in trunk", note: "" },
  { id: "rest", week: 38, who: "both", cat: "Us", title: "Rest, go on a date, take some photos of the two of you", note: "" },

  // ---- After birth ----
  { id: "hospitalqs", day: 0, who: "both", cat: "Baby", title: "In hospital: ask for a lactation consultant and about newborn screenings",
    note: "Routine: vitamin K shot, eye ointment, hepatitis B vaccine, hearing test, heel-prick screen, pulse-ox heart screen." },
  { id: "birthcert", day: 1, who: "a", cat: "Admin", title: "Birth certificate and Social Security number forms",
    note: "Usually done at the hospital before discharge." },
  { id: "firstpeds", day: 4, who: "both", cat: "Baby", title: "First pediatrician visit (baby about 3 to 5 days old)", note: "Book it before you leave the hospital." },
  { id: "birthweight", day: 14, who: "both", cat: "Baby", title: "Weight check: baby back to birth weight around 2 weeks", note: "" },
  { id: "moodcheck", day: 14, who: "both", cat: "Us", title: "Honest check-in on both your moods",
    note: "Baby blues should be fading by 2 weeks. See the Mood card." },
  { id: "obcheckin", day: 21, who: "b", cat: "Health", title: "Her postpartum check-in with the OB (within 3 weeks)",
    note: "ACOG recommends contact within 3 weeks and a full visit by 12 weeks." },
  { id: "pflhim", day: 7, who: "a", cat: "Admin", title: "Him: plan and file Paid Family Leave for bonding (8 weeks)",
    note: "Can be used any time in the baby's first year, all at once or in pieces. File on SDI Online when the leave starts." },
  { id: "addinsurance", day: 30, who: "a", cat: "Admin", title: "Baby added to insurance (common 30-day deadline)", note: "" },
  { id: "pflher", day: 42, who: "b", cat: "Admin", title: "Her: file the Paid Family Leave bonding claim when disability ends",
    note: "Disability usually covers 6 weeks after a vaginal birth or 8 after a C-section. EDD mails the PFL form with the last disability payment. PFL then gives up to 8 more weeks." },
  { id: "fullpostpartum", day: 42, who: "b", cat: "Health", title: "Her full postpartum visit (by 12 weeks)", note: "" },
  { id: "twomonth", day: 60, who: "both", cat: "Baby", title: "2-month pediatrician visit and vaccines", note: "" },
];

// Cards: from = gestational week it becomes relevant (or "pp" for postpartum).
// callNow = red box. Keep bullets short.
window.CARDS = [
  { id: "callnow", pin: true, title: "Call or go in now", from: 0, tag: "Urgent",
    bullets: [
      "Pregnancy: bleeding, fluid that is green or brown, the baby moving less than usual, a severe headache, vision changes, sudden swelling of face or hands, upper belly pain, trouble breathing.",
      "Baby under 3 months: rectal temperature 100.4°F (38°C) or higher, trouble breathing, blue or gray lips, will not wake to feed.",
      "Her after birth: soaking a pad in an hour, clots bigger than an egg, chest pain, fever 100.4°F+, a painful swollen leg, thoughts of hurting herself or the baby.",
      "If in doubt, call. Nobody minds a false alarm. For emergencies call 911.",
    ],
    sources: [["CDC Hear Her", "https://www.cdc.gov/hearher/maternal-warning-signs/index.html"],
              ["AAP: fever", "https://www.healthychildren.org/English/health-issues/conditions/fever/Pages/When-to-Call-the-Pediatrician.aspx"]] },

  { id: "labor", title: "Is this labor?", from: 33, tag: "Birth",
    bullets: [
      "Practice (Braxton Hicks) contractions are irregular and fade when she rests, walks, or drinks water.",
      "Real labor contractions get longer, stronger, and closer together and do not stop with rest.",
      "A common rule for a first baby is 5-1-1: about 5 minutes apart, lasting 1 minute, for 1 hour. Use whatever rule your OB gives you.",
      "Water breaking: note the time and the color. Call even if contractions have not started.",
      "Use a contraction timer app so you are not doing math at 2am.",
    ],
    callNow: "Bleeding like a period, green or brown fluid, the baby moving less, or regular contractions before 37 weeks.",
    sources: [["ACOG: how to tell when labor begins", "https://www.acog.org/womens-health/faqs/how-to-tell-when-labor-begins"]] },

  { id: "movement", title: "Baby's movements", from: 28, tag: "Birth",
    bullets: [
      "Learn your baby's normal pattern. Babies do not move less near the end; it just feels different.",
      "If she notices fewer movements than usual, call the OB the same day. Do not wait until tomorrow.",
    ],
    callNow: "Noticeably fewer movements than normal.",
    sources: [["ACOG: special tests (kick counts)", "https://www.acog.org/womens-health/faqs/special-tests-for-monitoring-fetal-well-being"]] },

  { id: "preeclampsia", title: "Preeclampsia signs (before and up to 6 weeks after birth)", from: 20, tag: "Her health",
    bullets: [
      "A high blood pressure condition that can come on fast, even after delivery.",
      "Signs: headache that will not go away, blurry vision or spots, pain under the right ribs, sudden swelling of face or hands, shortness of breath, nausea late in pregnancy.",
    ],
    callNow: "Any of these signs. Do not wait for the next appointment.",
    sources: [["ACOG: preeclampsia", "https://www.acog.org/womens-health/faqs/preeclampsia-and-high-blood-pressure-during-pregnancy"]] },

  { id: "bag", title: "Hospital bag", from: 34, tag: "Birth",
    bullets: [
      "Her: ID, insurance card, phone charger (long cable), lip balm, robe, slippers, nursing bra, going-home clothes (loose, maternity size), toiletries, her own pillow.",
      "You: change of clothes, toiletries, snacks, water bottle, charger, anything for a long wait.",
      "Baby: going-home outfit, hat, swaddle or blanket for the car ride (over the straps, not under), car seat installed.",
      "The hospital usually provides diapers, wipes, pads, and mesh underwear. Take the extras home.",
    ],
    sources: [] },

  { id: "firstday", title: "The first 24 hours", from: 36, tag: "Baby",
    bullets: [
      "Skin-to-skin right after birth helps with temperature, breathing, and the first feed.",
      "Babies are often alert for the first hour or two, then very sleepy for the rest of the day. That is normal.",
      "Ask for the lactation consultant early, even if things seem fine.",
      "Routine care: vitamin K shot, eye ointment, hepatitis B vaccine, hearing test, heel-prick screen, pulse-ox heart screen. Ask about anything you are unsure of.",
      "First poops are black and sticky (meconium).",
    ],
    sources: [["AAP: newborn screening", "https://www.healthychildren.org/English/ages-stages/baby/Pages/Newborn-Screening-Tests.aspx"]] },

  { id: "feeding", title: "Feeding and diapers: is the baby getting enough?", from: 36, tag: "Baby",
    bullets: [
      "Expect 8 to 12 feeds in 24 hours. Feed on cues: rooting, hands to mouth, lip smacking. Crying is a late cue.",
      "Breast milk usually comes in between day 2 and day 5. Until then small amounts of colostrum are enough.",
      "Wet diapers: roughly 1 on day 1, 2 on day 2, rising to 6 or more a day by day 5 or 6.",
      "Poop goes from black to green to yellow by about day 5.",
      "Losing some weight in the first days is normal. Most babies are back to birth weight by about 2 weeks.",
    ],
    callNow: "Fewer wet diapers than expected, dark urine after day 4, no yellow poop by day 5, or a baby too sleepy to feed.",
    sources: [["AAP: is baby getting enough milk", "https://www.healthychildren.org/English/ages-stages/baby/breastfeeding/Pages/How-to-Tell-if-Baby-is-Getting-Enough-Milk.aspx"]] },

  { id: "sleep", title: "Safe sleep", from: 34, tag: "Baby",
    bullets: [
      "ABC: Alone, on their Back, in a Crib or bassinet. Every sleep, including naps.",
      "Firm, flat surface. No pillows, bumpers, blankets, or stuffed animals. No inclined sleepers.",
      "Room-share without bed-sharing, ideally for the first 6 months.",
      "Do not let the baby sleep on a couch or armchair, including on your chest if you might doze off.",
      "Stop swaddling when the baby shows signs of trying to roll. A pacifier at sleep time lowers SIDS risk.",
    ],
    sources: [["AAP: safe sleep", "https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/a-parents-guide-to-safe-sleep.aspx"]] },

  { id: "carseatcard", title: "Car seat basics", from: 33, tag: "Gear",
    bullets: [
      "Rear-facing, in the back seat. California law requires rear-facing until age 2 (unless the child is 40 lbs or 40 inches tall).",
      "Free seat checks in California: call your local CHP office and ask for a child passenger safety technician.",
      "Harness snug: you should not be able to pinch extra strap at the shoulder.",
      "Chest clip at armpit level.",
      "No puffy coats or blankets under the straps. Put a blanket over the buckled baby instead.",
      "Do not add inserts or covers that did not come with the seat.",
    ],
    sources: [["NHTSA car seats", "https://www.nhtsa.gov/equipment/car-seats-and-booster-seats"], ["CHP: California law", "https://www.chp.ca.gov/programs-services/programs/child-safety-seats/"], ["Find a technician", "https://cert.safekids.org/"]] },

  { id: "jaundice", title: "Jaundice (yellow skin)", from: 37, tag: "Baby",
    bullets: [
      "Common. Usually shows up on day 2 to 4 and the pediatrician checks for it.",
      "Frequent feeding helps clear it.",
    ],
    callNow: "Yellow spreading to the belly or legs, the whites of the eyes turning yellow, or a very sleepy baby who feeds poorly.",
    sources: [["AAP: jaundice", "https://www.healthychildren.org/English/ages-stages/baby/Pages/Jaundice.aspx"]] },

  { id: "cord", title: "Umbilical cord and baths", from: 37, tag: "Baby",
    bullets: [
      "Keep the stump clean and dry. Fold the diaper below it.",
      "Sponge baths until it falls off, usually within 1 to 3 weeks.",
    ],
    callNow: "Redness spreading around the base, pus, a bad smell, or bleeding that does not stop.",
    sources: [["AAP: umbilical cord care", "https://www.healthychildren.org/English/ages-stages/baby/bathing-skin-care/Pages/Umbilical-Cord-Care.aspx"]] },

  { id: "crying", title: "Crying and coping", from: 37, tag: "Baby",
    bullets: [
      "Crying usually increases from about week 2 and peaks around 6 to 8 weeks, then eases. This is normal (the \"PURPLE\" crying period).",
      "Run the list: hungry, diaper, gas or burp, too hot or cold, overtired, wants to be held.",
      "What often works: swaddle, hold on the side while in your arms, loud shushing, gentle swinging, sucking. Always back to sleep in the crib.",
      "If you are at your limit: put the baby down safely in the crib, step away for 10 minutes, call someone. Never shake a baby.",
    ],
    sources: [["The Period of PURPLE Crying", "https://dontshake.org/purple-crying"]] },

  { id: "recovery", title: "Her recovery", from: 36, tag: "Her health",
    bullets: [
      "Bleeding (lochia) lasts up to about 6 weeks and should slowly get lighter.",
      "Vaginal birth: peri bottle, ice packs, sitz baths. C-section: lift nothing heavier than the baby, support the incision when coughing.",
      "Rest is part of recovery, not a reward. Your job is to protect it.",
      "Preeclampsia can start after birth. The warning signs card still applies for 6 weeks.",
    ],
    callNow: "Soaking a pad in an hour, clots bigger than an egg, fever 100.4°F+, chest pain, trouble breathing, a painful swollen leg, a headache that will not go away.",
    sources: [["CDC Hear Her: urgent warning signs", "https://www.cdc.gov/hearher/maternal-warning-signs/index.html"]] },

  { id: "mood", title: "Mood: baby blues vs. postpartum depression", from: 36, tag: "Her health",
    bullets: [
      "Baby blues (tearful, overwhelmed, moody) are very common and usually fade within 2 weeks.",
      "If it lasts longer than 2 weeks, gets worse, or she cannot sleep even when the baby sleeps, talk to the OB. It is common and treatable.",
      "Anxiety, racing thoughts, or intrusive scary thoughts count too.",
      "Partners can get postpartum depression as well. Check in on yourself.",
      "National Maternal Mental Health Hotline: call or text 1-833-852-6262 (24/7). Postpartum Support International: 1-800-944-4773.",
    ],
    callNow: "Any thoughts of harming herself or the baby: call or text 988, or 911.",
    sources: [["National Maternal Mental Health Hotline", "https://mchb.hrsa.gov/national-maternal-mental-health-hotline"], ["Postpartum Support International", "https://postpartum.net"]] },

  { id: "caleave", title: "California leave and pay", from: 33, tag: "California",
    bullets: [
      "Pay (from the state, through EDD): she can get Disability Insurance from up to 4 weeks before the due date through 6 weeks after birth (8 after a C-section). Then each of you can get up to 8 weeks of Paid Family Leave for bonding. It pays part of your salary, not all of it.",
      "Job protection (separate from pay): she gets up to 4 months of Pregnancy Disability Leave. Each of you can get up to 12 weeks of CFRA bonding leave if you've worked at least a year (1,250+ hours) for an employer with 5+ employees.",
      "Bonding leave must be used within the baby's first year. It can be split up.",
      "Give each employer 30 days' notice if you can.",
      "Who qualifies for state pay depends on paying into CA SDI (\"CASDI\" on your paystub). Use the EDD calculator to estimate your weekly amount.",
    ],
    sources: [["EDD: pregnancy leave", "https://edd.ca.gov/en/disability/pregnancy-leave/"], ["CA Civil Rights Dept: leave guide", "https://calcivilrights.ca.gov/employment/pdl-bonding-guide/"], ["EDD calculator", "https://edd.ca.gov/en/disability/PFL_Calculator/"]] },
  { id: "partner", title: "The partner's job", from: 33, tag: "Us",
    bullets: [
      "Protect her sleep. Take a shift: diaper changes, burping, settling, bringing the baby to her.",
      "Run the house: meals, water and snacks while she feeds, laundry, dishes.",
      "Be the gatekeeper for visitors and advice.",
      "Keep the feed and diaper log so she does not have to remember.",
      "Watch her mood and your own. Ask directly how she is doing.",
    ],
    sources: [] },

  { id: "fever", title: "Fever in a newborn", from: 37, tag: "Baby",
    bullets: [
      "Under 3 months, any rectal temperature of 100.4°F (38°C) or higher needs a call to the doctor right away, even if the baby seems fine.",
      "Rectal is the accurate method at this age. Get a digital thermometer before the birth.",
      "Do not give any medicine to a baby under 3 months unless the doctor tells you to.",
    ],
    callNow: "100.4°F (38°C) or higher, rectal.",
    sources: [["AAP: when to call about fever", "https://www.healthychildren.org/English/health-issues/conditions/fever/Pages/When-to-Call-the-Pediatrician.aspx"]] },
];
