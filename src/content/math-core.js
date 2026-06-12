// Crystal Quest Academy — Math Core units
// Theme: cat academy students, dragon hatchlings, crystal quests, and the idol group Stellar Nine.

export default [
  {
    id: "math-u1",
    subject: "math",
    title: "Number Rescue",
    emoji: "🔢",
    gradeLevel: 5,
    order: 1,
    description: "The Academy's number crystals are scattered — learn place value, rounding, and your times-table spells to rescue them!",
    albertaOutcome: "Bridges Grade 5 number sense (place value to millions, decimals to hundredths, multiplication and division facts) toward the Grade 7 Number strand.",
    concepts: [
      {
        id: "math-u1-c1",
        title: "Place Value Power (to Millions and Hundredths)",
        activities: [
          {
            id: "math-u1-c1-a1",
            type: "story",
            modality: "story",
            title: "The Crystal Vault of Ten",
            pages: [
              { text: "Mika the cat student pressed her paw on the vault door of Crystal Quest Academy. Inside, crystals were stored in magic columns. Each column could only hold NINE crystals. The moment a tenth crystal landed, POOF — all ten fused into ONE bigger crystal that jumped to the next column on the left." },
              { text: "The columns had names: ones, tens, hundreds, thousands... all the way up to millions. Mika realized the columns were just like the places in a number. The digit 3 in the tens column means 3 tens — that is 30. The same digit 3 in the hundreds column means 300!", question: { question: "In the number 4,302, what does the 3 mean?", options: ["3 ones", "3 hundreds", "3 thousands"], answer: 1, explain: "Count the places from the right: 2 ones, 0 tens, 3 hundreds. The 3 sits in the hundreds column, so it means 300." } },
              { text: "Then Mika found tiny crystals to the RIGHT of the ones column, past a glowing dot. The first tiny column held tenths (a whole crystal cut into 10 equal slivers). The next held hundredths (cut into 100!). So 2.45 means 2 wholes, 4 tenths, and 5 hundredths.", question: { question: "In 6.07, what does the 7 mean?", options: ["7 tenths", "7 wholes", "7 hundredths"], answer: 2, explain: "After the dot comes tenths first, then hundredths. The 0 is in the tenths spot, so the 7 is 7 hundredths." } }
            ]
          },
          {
            id: "math-u1-c1-a2",
            type: "chant",
            modality: "audio",
            title: "The Place Value Climb",
            bpm: 92,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Ones, tens, hundreds, thousands climb,",
              "every place grows ten times each time!",
              "Past the dot the slices fall —",
              "tenths, then hundredths, tiny and small!"
            ],
            checkQuestion: { question: "Each place is how many times bigger than the place to its right?", options: ["2 times", "10 times", "100 times"], answer: 1 }
          },
          {
            id: "math-u1-c1-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Build the Crystal Number",
            instructions: "The number is 3,254. Tap each digit and place it in its home column — one digit at a time, left to right!",
            items: [
              { id: "i1", label: "3" },
              { id: "i2", label: "2" },
              { id: "i3", label: "5" },
              { id: "i4", label: "4" }
            ],
            targets: [
              { id: "t1", label: "Thousands ⬛⬛⬛ (groups of 1,000)", accepts: ["i1"] },
              { id: "t2", label: "Hundreds ⬛⬛ (groups of 100)", accepts: ["i2"] },
              { id: "t3", label: "Tens ⬛ (groups of 10)", accepts: ["i3"] },
              { id: "t4", label: "Ones 🔹 (single crystals)", accepts: ["i4"] }
            ]
          },
          {
            id: "math-u1-c1-a4",
            type: "mc",
            modality: "verbal",
            title: "Read the Million Map",
            question: "The dragon census says 1,250,000 dragons live in the Crystal Mountains. How do you read that number out loud?",
            options: [
              "One million, two hundred fifty thousand",
              "One hundred twenty-five thousand",
              "Twelve million, fifty thousand",
              "One thousand, two hundred fifty"
            ],
            answer: 0,
            explain: "Read it in chunks of three digits: 1 (million), 250 (thousand), 000. So it is one million, two hundred fifty thousand dragons. That is a LOT of wings."
          },
          {
            id: "math-u1-c1-a5",
            type: "dictation",
            modality: "writing",
            title: "Explain It Like a Professor Cat",
            prompt: "35 and 53 use the same two digits. Explain WHY they are different numbers. Say your answer out loud or type it.",
            expectedKeywords: ["place", "tens", "ones"],
            minWords: 8,
            modelAnswer: "The place a digit sits in changes its value. In 35 the 3 is in the tens place so it means 30, but in 53 the 3 is in the ones place so it only means 3."
          }
        ]
      },
      {
        id: "math-u1-c2",
        title: "Comparing and Rounding Decimals",
        activities: [
          {
            id: "math-u1-c2-a1",
            type: "chant",
            modality: "audio",
            title: "Five or More, Let It Soar",
            bpm: 96,
            intro: "This is the rounding spell every cat at the Academy knows. Chant it twice!",
            lines: [
              "Look one door to the right,",
              "that digit tells you wrong or right:",
              "five or more? Let it soar!",
              "Four or less? Let it rest!"
            ],
            checkQuestion: { question: "Round 3.47 to the nearest tenth.", options: ["3.4", "3.5", "4.0"], answer: 1 }
          },
          {
            id: "math-u1-c2-a2",
            type: "mc",
            modality: "verbal",
            title: "The Potion Race",
            question: "Two potions are racing to fill first. Potion A is 0.7 full and Potion B is 0.65 full. Which potion has MORE in it?",
            options: ["Potion A (0.7)", "Potion B (0.65)", "They are exactly equal"],
            answer: 0,
            explain: "Tricky! 0.65 LOOKS longer, but compare tenths first: 0.7 is 7 tenths and 0.65 is only 6 tenths and a bit. More digits does not mean bigger. 0.7 wins!"
          },
          {
            id: "math-u1-c2-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Decimal Number Line Hop",
            instructions: "Hop each decimal onto its spot on the number line, smallest to biggest. Take it one hop at a time!",
            items: [
              { id: "i1", label: "0.3" },
              { id: "i2", label: "0.35" },
              { id: "i3", label: "0.5" },
              { id: "i4", label: "0.8" }
            ],
            targets: [
              { id: "t1", label: "0 ——🐾—— 1st spot (closest to 0)", accepts: ["i1"] },
              { id: "t2", label: "——🐾—— 2nd spot (just past 0.3)", accepts: ["i2"] },
              { id: "t3", label: "——🐾—— 3rd spot (the middle, halfway)", accepts: ["i3"] },
              { id: "t4", label: "——🐾—— 4th spot (closest to 1)", accepts: ["i4"] }
            ]
          },
          {
            id: "math-u1-c2-a4",
            type: "match",
            modality: "visual",
            title: "Rounding Crystal Match",
            instructions: "Match each crystal price to its rounded value (nearest whole number)!",
            pairs: [
              ["3.2 coins", "3 coins"],
              ["3.8 coins", "4 coins"],
              ["6.5 coins", "7 coins"],
              ["9.1 coins", "9 coins"],
              ["7.9 coins", "8 coins"]
            ]
          }
        ]
      },
      {
        id: "math-u1-c3",
        title: "Multiplication Facts to 12",
        activities: [
          {
            id: "math-u1-c3-a1",
            type: "chant",
            modality: "audio",
            title: "The Hard Facts Anthem (Stellar Nine Remix)",
            bpm: 100,
            intro: "Stellar Nine wrote this anthem for the five TOUGHEST facts in the whole times table. Stomp the beat and chant it like a concert encore!",
            lines: [
              "Six times seven? Forty-two! Six times eight? Forty-eight, woo!",
              "Seven times eight is fifty-six, seven times nine? Sixty-three tricks!",
              "Eight times eight is sixty-four —",
              "stomp your paws and chant once more!"
            ],
            checkQuestion: { question: "What is 7 × 8?", options: ["54", "56", "63"], answer: 1 }
          },
          {
            id: "math-u1-c3-a2",
            type: "chant",
            modality: "audio",
            title: "Five-Six-Seven-Eight!",
            bpm: 96,
            intro: "Dance captains count you in: five, six, seven, eight! That count-in IS the answer — 56 = 7 × 8. Chant it!",
            lines: [
              "Five, six, seven, eight —",
              "fifty-six is seven times eight!",
              "Count it like a dance routine,",
              "the trickiest fact on the scene!"
            ],
            checkQuestion: { question: "Five, six, seven, eight... so 56 = ?", options: ["6 × 8", "7 × 8", "7 × 7"], answer: 1 }
          },
          {
            id: "math-u1-c3-a3",
            type: "match",
            modality: "visual",
            title: "Spell Power Match",
            instructions: "Each spell has a power level. Match the multiplication spell to its power!",
            pairs: [
              ["6 × 7", "42"],
              ["6 × 8", "48"],
              ["7 × 8", "56"],
              ["8 × 8", "64"],
              ["7 × 9", "63"],
              ["9 × 9", "81"]
            ]
          },
          {
            id: "math-u1-c3-a4",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Dragon Egg Arrays",
            instructions: "Dragon eggs sit in neat rows. Count the rows and columns, then drop each egg pattern onto its matching fact. Rows × columns = total!",
            items: [
              { id: "i1", label: "🥚🥚🥚 in 4 rows (3 across, 4 down)" },
              { id: "i2", label: "🥚🥚🥚🥚🥚 in 5 rows (5 across, 5 down)" },
              { id: "i3", label: "🥚🥚🥚🥚🥚🥚 in 7 rows (6 across, 7 down)" },
              { id: "i4", label: "🥚🥚🥚🥚 in 6 rows (4 across, 6 down)" }
            ],
            targets: [
              { id: "t1", label: "3 × 4 = 12", accepts: ["i1"] },
              { id: "t2", label: "5 × 5 = 25", accepts: ["i2"] },
              { id: "t3", label: "6 × 7 = 42", accepts: ["i3"] },
              { id: "t4", label: "4 × 6 = 24", accepts: ["i4"] }
            ]
          },
          {
            id: "math-u1-c3-a5",
            type: "fill",
            modality: "verbal",
            title: "Finish the Concert Cheer",
            sentence: "The crowd chants: six times seven is ___, and eight times eight is ___!",
            answers: [
              { value: "42", accept: ["forty-two", "forty two", "fortytwo"] },
              { value: "64", accept: ["sixty-four", "sixty four", "sixtyfour"] }
            ],
            hint: "Sing the Hard Facts Anthem in your head — the answers are in the first and third lines!"
          }
        ]
      },
      {
        id: "math-u1-c4",
        title: "Division Facts and Intro to Long Division",
        activities: [
          {
            id: "math-u1-c4-a1",
            type: "chant",
            modality: "audio",
            title: "Sharing Is the Spell",
            bpm: 90,
            intro: "Division is just fair sharing. Chant it slow and steady, like a marching beat.",
            lines: [
              "Division is sharing, fair and square,",
              "forty-two snacks, six cats there,",
              "each cat purrs with seven to munch —",
              "division splits the whole bunch!"
            ],
            checkQuestion: { question: "So what is 42 ÷ 6?", options: ["6", "7", "8"], answer: 1 }
          },
          {
            id: "math-u1-c4-a2",
            type: "story",
            modality: "story",
            title: "The Long Division Gate",
            pages: [
              { text: "A stone gate blocked the quest path. Carved on it: 72 ÷ 3. Mika's dragon hatchling, Ember, squeaked nervously. The gate spirit boomed: ONE STEP AT A TIME, TRAVELERS. First, look only at the 7 tens. How many 3s fit in 7? Two! Write 2 on top. Two 3s make 6, and 7 minus 6 leaves 1 ten left over." },
              { text: "Now bring down the 2 ones to sit beside the leftover 1 ten. That makes 12. The gate glowed. How many 3s fit in 12?", question: { question: "How many 3s fit in 12?", options: ["3", "4", "5"], answer: 1, explain: "3, 6, 9, 12 — that is four 3s. So 12 ÷ 3 = 4." } },
              { text: "Mika wrote the 4 on top, next to the 2. The answer was 24, and the gate swung open! Ember did a loop in the air. Long division is just small steps: divide, multiply, subtract, bring down — then repeat.", question: { question: "So what is 72 ÷ 3?", options: ["21", "24", "27"], answer: 1, explain: "Step one gave 2 tens, step two gave 4 ones. Together: 24. Check it: 24 × 3 = 72!" } }
            ]
          },
          {
            id: "math-u1-c4-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Fair Share the Fish Treats",
            instructions: "Share the fish treats fairly. Drop each pile onto the cat team that gets that share!",
            items: [
              { id: "i1", label: "🐟🐟🐟🐟🐟🐟 — 24 treats for 4 cats" },
              { id: "i2", label: "🐟🐟🐟🐟🐟 — 30 treats for 6 cats" },
              { id: "i3", label: "🐟🐟🐟🐟 — 16 treats for 2 cats" },
              { id: "i4", label: "🐟🐟🐟 — 27 treats for 3 cats" }
            ],
            targets: [
              { id: "t1", label: "Each cat gets 6", accepts: ["i1"] },
              { id: "t2", label: "Each cat gets 5", accepts: ["i2"] },
              { id: "t3", label: "Each cat gets 8", accepts: ["i3"] },
              { id: "t4", label: "Each cat gets 9", accepts: ["i4"] }
            ]
          },
          {
            id: "math-u1-c4-a4",
            type: "fill",
            modality: "verbal",
            title: "Multiplication in Reverse",
            sentence: "Because 7 × 8 = 56, we know 56 ÷ 7 = ___ and 56 ÷ 8 = ___.",
            answers: [
              { value: "8", accept: ["eight"] },
              { value: "7", accept: ["seven"] }
            ],
            hint: "Division undoes multiplication — the same three numbers are a fact family!"
          },
          {
            id: "math-u1-c4-a5",
            type: "dictation",
            modality: "writing",
            title: "Teach Ember Why",
            prompt: "Ember the hatchling does not understand why 20 ÷ 4 = 5. Explain WHY, using sharing or groups. Say it out loud or type it.",
            expectedKeywords: ["share", "groups", "each"],
            minWords: 8,
            modelAnswer: "If you share 20 treats with 4 dragons, each dragon gets 5, because 4 groups of 5 makes 20."
          }
        ]
      }
    ]
  },
  {
    id: "math-u2",
    subject: "math",
    title: "Fraction Forest",
    emoji: "🌲",
    gradeLevel: 5,
    order: 2,
    description: "Deep in the enchanted forest, every tree splits its magic into equal parts — master fractions to earn the Forest Crystal!",
    albertaOutcome: "Grade 5 Number: demonstrate understanding of fractions, equivalent fractions, comparing fractions, and converting between mixed numbers and improper fractions.",
    concepts: [
      {
        id: "math-u2-c1",
        title: "What Fractions Mean",
        activities: [
          {
            id: "math-u2-c1-a1",
            type: "chant",
            modality: "audio",
            title: "Top and Bottom Spell",
            bpm: 92,
            intro: "Every fraction is two numbers with two jobs. Chant their jobs!",
            lines: [
              "The bottom number cuts the cake,",
              "the top number is the share you take!",
              "Three out of four? Write 3 on top,",
              "4 on the bottom — now you cannot stop!"
            ],
            checkQuestion: { question: "In the fraction 3/4, what does the 4 tell you?", options: ["How many pieces you take", "How many equal pieces the whole is cut into", "How many cakes there are"], answer: 1 }
          },
          {
            id: "math-u2-c1-a2",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Pizza Slice Sorting",
            instructions: "The forest cats ordered pizza! Each pizza shows eaten slices. Drop each pizza onto the fraction it shows.",
            items: [
              { id: "i1", label: "🍕 eaten, ⚪⚪⚪ left (1 of 4 slices eaten)" },
              { id: "i2", label: "🍕🍕🍕 eaten, ⚪ left (3 of 4 slices eaten)" },
              { id: "i3", label: "🍕 eaten, ⚪ left (1 of 2 slices eaten)" },
              { id: "i4", label: "🍕🍕 eaten, ⚪ left (2 of 3 slices eaten)" }
            ],
            targets: [
              { id: "t1", label: "1/4", accepts: ["i1"] },
              { id: "t2", label: "3/4", accepts: ["i2"] },
              { id: "t3", label: "1/2", accepts: ["i3"] },
              { id: "t4", label: "2/3", accepts: ["i4"] }
            ]
          },
          {
            id: "math-u2-c1-a3",
            type: "mc",
            modality: "verbal",
            title: "The Equal Pieces Rule",
            question: "Ember cut a berry pie into 4 pieces, but one piece was HUGE and three were tiny. Ember says the huge piece is 1/4 of the pie. Is Ember right?",
            options: [
              "Yes — there are 4 pieces, so each is 1/4",
              "No — fraction pieces must be EQUAL sizes",
              "Yes — the biggest piece is always 1/4"
            ],
            answer: 1,
            explain: "Fractions only work when the pieces are equal! 1/4 means one of four EQUAL pieces. Ember's huge piece is more than 1/4. Nice try, little dragon."
          },
          {
            id: "math-u2-c1-a4",
            type: "story",
            modality: "story",
            title: "The Crystal Bridge of Halves",
            pages: [
              { text: "The quest team reached a river. The bridge keeper, an ancient cat named Whisker Sage, held up a glowing crystal bar split into 8 equal segments. Light up exactly HALF of this crystal and you may cross, she purred. Mika counted the segments: 8 in all. Half means splitting into 2 equal teams." },
              { text: "Mika touched segments one by one: 🔆🔆🔆🔆⬛⬛⬛⬛. Four glowing, four dark. Whisker Sage smiled. You lit 4 out of 8 — and 4/8 is exactly one half.", question: { question: "Why is 4/8 the same as 1/2?", options: ["Because 4 + 8 = 12", "Because 4 is half of 8", "Because 8 is bigger than 4"], answer: 1, explain: "Half of 8 segments is 4 segments. Taking 4 out of 8 equal parts is the same amount as 1 out of 2 equal parts." } }
            ]
          }
        ]
      },
      {
        id: "math-u2-c2",
        title: "Equivalent Fractions",
        activities: [
          {
            id: "math-u2-c2-a1",
            type: "chant",
            modality: "audio",
            title: "Same Spell, New Costume",
            bpm: 94,
            intro: "Equivalent fractions are the same amount wearing a different costume. Chant the rule!",
            lines: [
              "Times the top and bottom by the same,",
              "the value never changes — that is the game!",
              "One half, two fourths, three sixths, four eighths,",
              "same amount of magic on all our plates!"
            ],
            checkQuestion: { question: "Which fraction is equivalent to 1/2?", options: ["2/3", "3/6", "1/4"], answer: 1 }
          },
          {
            id: "math-u2-c2-a2",
            type: "match",
            modality: "visual",
            title: "Twin Fraction Finder",
            instructions: "Every fraction has a secret twin. Match the twins!",
            pairs: [
              ["1/2", "4/8"],
              ["1/3", "2/6"],
              ["2/5", "4/10"],
              ["3/4", "6/8"],
              ["1/4", "2/8"]
            ]
          },
          {
            id: "math-u2-c2-a3",
            type: "fill",
            modality: "verbal",
            title: "Grow the Fraction",
            sentence: "To turn 1/3 into sixths, multiply top and bottom by 2: that makes ___ / 6. So 1/3 and 2/6 are ___ fractions.",
            answers: [
              { value: "2", accept: ["two"] },
              { value: "equivalent", accept: ["equal", "equivilent", "equivalant", "the same"] }
            ],
            hint: "1 × 2 on top, 3 × 2 on the bottom. Same value, new costume!"
          },
          {
            id: "math-u2-c2-a4",
            type: "dictation",
            modality: "writing",
            title: "Convince the Bridge Keeper",
            prompt: "Whisker Sage does not believe 1/2 and 2/4 are the same amount. Explain WHY they are, using pizza or chocolate as your picture. Say it out loud or type it.",
            expectedKeywords: ["pieces", "same", "half"],
            minWords: 8,
            modelAnswer: "If you cut a pizza into 2 pieces and take 1, you get the same amount as cutting it into 4 pieces and taking 2, because two small quarters together make one half."
          }
        ]
      },
      {
        id: "math-u2-c3",
        title: "Comparing Fractions",
        activities: [
          {
            id: "math-u2-c3-a1",
            type: "chant",
            modality: "audio",
            title: "Who Wins the Fraction Battle",
            bpm: 96,
            intro: "Two rules for fraction battles. Chant them like a battle cry!",
            lines: [
              "Same bottom? Check the top —",
              "the bigger top comes out on top!",
              "Same top? Then flip the rule —",
              "the smaller bottom rules the school!"
            ],
            checkQuestion: { question: "Which is bigger: 3/8 or 5/8?", options: ["3/8", "5/8", "They are equal"], answer: 1 }
          },
          {
            id: "math-u2-c3-a2",
            type: "mc",
            modality: "verbal",
            title: "The Smaller Bottom Mystery",
            question: "Why is 1/3 of a chocolate bar BIGGER than 1/4 of the same bar?",
            options: [
              "Because 3 is smaller than 4, so cutting into 3 pieces makes BIGGER pieces",
              "Because 4 is bigger than 3, so 1/4 is bigger",
              "They are the same size"
            ],
            answer: 0,
            explain: "Imagine sharing one chocolate bar 🍫. Share it between 3 cats and each piece is big. Share it between 4 cats and each piece is smaller. Fewer pieces = bigger pieces!"
          },
          {
            id: "math-u2-c3-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Fraction Number Line Trek",
            instructions: "Place each fraction on the trail from 0 to 1. One fraction at a time — use 1/2 as your landmark in the middle!",
            items: [
              { id: "i1", label: "1/4" },
              { id: "i2", label: "1/2" },
              { id: "i3", label: "3/4" },
              { id: "i4", label: "1/8" }
            ],
            targets: [
              { id: "t1", label: "0 —🐾— just past the start (smallest)", accepts: ["i4"] },
              { id: "t2", label: "—🐾— a quarter of the way", accepts: ["i1"] },
              { id: "t3", label: "—🐾— the halfway landmark", accepts: ["i2"] },
              { id: "t4", label: "—🐾— 1: three quarters along (biggest)", accepts: ["i3"] }
            ]
          },
          {
            id: "math-u2-c3-a4",
            type: "story",
            modality: "story",
            title: "The Potion-Off",
            pages: [
              { text: "At the Academy potion contest, two students faced off. Suki filled her flask 2/3 full of moonberry juice. Taro filled his flask 2/5 full. Both flasks were exactly the same size. The judges, three dragon hatchlings in tiny bow ties, leaned in." },
              { text: "Both potions used 2 scoops, said the head judge, but the flasks were divided differently. Thirds are BIG sections — only 3 fit in a flask. Fifths are smaller — 5 must squeeze in.", question: { question: "Whose flask is fuller: Suki's 2/3 or Taro's 2/5?", options: ["Suki's 2/3", "Taro's 2/5", "Equal"], answer: 0, explain: "Same top number (2), so compare the pieces: thirds are bigger pieces than fifths. Two BIG pieces beat two small ones. Suki wins!" } }
            ]
          }
        ]
      },
      {
        id: "math-u2-c4",
        title: "Mixed Numbers and Improper Fractions",
        activities: [
          {
            id: "math-u2-c4-a1",
            type: "chant",
            modality: "audio",
            title: "The Mixed-Up Makeover",
            bpm: 90,
            intro: "Turn a mixed number into an improper fraction with this spell. Chant it slow!",
            lines: [
              "Multiply the bottom by the whole,",
              "then add the top — that is your goal!",
              "Stack it over the bottom you know,",
              "two and one third becomes seven thirds — go!"
            ],
            checkQuestion: { question: "What is 2 1/3 as an improper fraction?", options: ["5/3", "7/3", "6/3"], answer: 1 }
          },
          {
            id: "math-u2-c4-a2",
            type: "match",
            modality: "visual",
            title: "Costume Swap Match",
            instructions: "Match each mixed number to its improper-fraction costume!",
            pairs: [
              ["1 1/2", "3/2"],
              ["2 1/4", "9/4"],
              ["1 2/3", "5/3"],
              ["3 1/2", "7/2"],
              ["2 3/4", "11/4"]
            ]
          },
          {
            id: "math-u2-c4-a3",
            type: "fill",
            modality: "verbal",
            title: "The Pie Stack",
            sentence: "Ember ate 5 halves of pie: 🥧🥧 + half. Five halves (5/2) is the same as ___ and a half pies.",
            answers: [
              { value: "2", accept: ["two"] }
            ],
            hint: "Every 2 halves make 1 whole pie. How many whole pies hide inside 5 halves?"
          },
          {
            id: "math-u2-c4-a4",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Whole or More-Than-Whole?",
            instructions: "Sort each fraction into the right treasure chest. If the top is bigger than the bottom, there is MORE than one whole hiding inside!",
            items: [
              { id: "i1", label: "3/4" },
              { id: "i2", label: "7/4" },
              { id: "i3", label: "5/5" },
              { id: "i4", label: "9/2" }
            ],
            targets: [
              { id: "t1", label: "Less than 1 whole 🪙", accepts: ["i1"] },
              { id: "t2", label: "Exactly 1 whole 🏅", accepts: ["i3"] },
              { id: "t3", label: "More than 1 whole 💎", accepts: ["i2", "i4"] }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "math-u3",
    subject: "math",
    title: "Decimal Dragons",
    emoji: "🐉",
    gradeLevel: 6,
    order: 3,
    description: "The Decimal Dragons hop their glowing dots across numbers — learn their hopping spells to add, subtract, multiply, and divide decimals!",
    albertaOutcome: "Grade 6 Number: add and subtract decimals, multiply and divide by powers of 10, and multiply and divide decimals in problem situations.",
    concepts: [
      {
        id: "math-u3-c1",
        title: "Adding and Subtracting Decimals",
        activities: [
          {
            id: "math-u3-c1-a1",
            type: "chant",
            modality: "audio",
            title: "Line Up the Dots",
            bpm: 92,
            intro: "Before any decimal adding, the dots must stand in a straight line — like idols in formation. Chant it!",
            lines: [
              "Line up the dots before you start,",
              "point under point — that is the art!",
              "Fill empty spots with a zero friend,",
              "then add straight down to the end!"
            ],
            checkQuestion: { question: "What is 1.5 + 0.25?", options: ["1.75", "0.40", "1.30"], answer: 0 }
          },
          {
            id: "math-u3-c1-a2",
            type: "mc",
            modality: "verbal",
            title: "Crystal Coin Shopping",
            question: "Mika has 5.50 crystal coins. She buys a dragon snack for 2.25 coins. How many coins does she have left? (One step: just subtract.)",
            options: ["3.25 coins", "3.35 coins", "2.25 coins", "7.75 coins"],
            answer: 0,
            explain: "Line up the dots: 5.50 minus 2.25. Hundredths: 0 take away 5 needs a borrow — 10 - 5 = 5. Tenths: 4 - 2 = 2. Wholes: 5 - 2 = 3. Answer: 3.25 coins."
          },
          {
            id: "math-u3-c1-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Formation Check!",
            instructions: "Stellar Nine is adding 3.4 + 1.25 on stage. Put each step in order, first to last — one step per spotlight!",
            items: [
              { id: "i1", label: "Write the numbers with the dots lined up" },
              { id: "i2", label: "Give 3.4 a zero friend: 3.40" },
              { id: "i3", label: "Add the columns: 3.40 + 1.25" },
              { id: "i4", label: "Land the dot in the answer: 4.65" }
            ],
            targets: [
              { id: "t1", label: "Spotlight 1 (first)", accepts: ["i1"] },
              { id: "t2", label: "Spotlight 2", accepts: ["i2"] },
              { id: "t3", label: "Spotlight 3", accepts: ["i3"] },
              { id: "t4", label: "Spotlight 4 (finale)", accepts: ["i4"] }
            ]
          },
          {
            id: "math-u3-c1-a4",
            type: "dictation",
            modality: "writing",
            title: "Why the Dots Must Line Up",
            prompt: "Explain WHY we line up the decimal points before adding. What could go wrong if we did not? Say it out loud or type it.",
            expectedKeywords: ["place", "tenths", "line"],
            minWords: 8,
            modelAnswer: "Lining up the points keeps each place value in its own column, so tenths add with tenths and ones add with ones. If you do not line them up, you might add tenths to ones and get a wrong answer."
          }
        ]
      },
      {
        id: "math-u3-c2",
        title: "Multiplying and Dividing by 10, 100, 1000",
        activities: [
          {
            id: "math-u3-c2-a1",
            type: "chant",
            modality: "audio",
            title: "The Dot Hop",
            bpm: 98,
            intro: "Decimal Dragons make the dot HOP. Times means hop right, divide means hop left. Chant and hop along!",
            lines: [
              "Times ten? The dot hops one hop right!",
              "Divide by ten? It hops left — all right!",
              "A hundred means two hops, a thousand means three,",
              "hop that dot like a dragon — whee!"
            ],
            checkQuestion: { question: "What is 3.5 × 10?", options: ["0.35", "35", "350"], answer: 1 }
          },
          {
            id: "math-u3-c2-a2",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Hop the Dot Home",
            instructions: "Start with 4.2 every time. Hop the dot and drop each spell onto its answer!",
            items: [
              { id: "i1", label: "4.2 × 10" },
              { id: "i2", label: "4.2 × 100" },
              { id: "i3", label: "4.2 ÷ 10" },
              { id: "i4", label: "4.2 ÷ 100" }
            ],
            targets: [
              { id: "t1", label: "42 (one hop right ➡️)", accepts: ["i1"] },
              { id: "t2", label: "420 (two hops right ➡️➡️)", accepts: ["i2"] },
              { id: "t3", label: "0.42 (one hop left ⬅️)", accepts: ["i3"] },
              { id: "t4", label: "0.042 (two hops left ⬅️⬅️)", accepts: ["i4"] }
            ]
          },
          {
            id: "math-u3-c2-a3",
            type: "match",
            modality: "visual",
            title: "Power-of-Ten Pairs",
            instructions: "Match each dragon spell to its result!",
            pairs: [
              ["7.5 × 10", "75"],
              ["7.5 × 100", "750"],
              ["6.0 ÷ 10", "0.6"],
              ["2.5 × 1000", "2500"],
              ["80 ÷ 100", "0.8"]
            ]
          },
          {
            id: "math-u3-c2-a4",
            type: "fill",
            modality: "verbal",
            title: "Hatchling Homework Help",
            sentence: "Ember has 1.5 crystal coins. A magic spell multiplies them by 100. Now Ember has ___ coins, because the dot hopped ___ places to the right.",
            answers: [
              { value: "150", accept: ["150.0", "one hundred fifty", "one hundred and fifty"] },
              { value: "2", accept: ["two"] }
            ],
            hint: "100 has two zeros, so the dot makes two hops to the right: 1.5 ➡️ 15 ➡️ 150."
          }
        ]
      },
      {
        id: "math-u3-c3",
        title: "Multiplying Decimals",
        activities: [
          {
            id: "math-u3-c3-a1",
            type: "chant",
            modality: "audio",
            title: "Count the Places, Hop the Dot",
            bpm: 94,
            intro: "Multiplying decimals is a two-part spell. Chant both parts!",
            lines: [
              "Multiply like whole numbers first,",
              "then count the decimal places — burst!",
              "Hop the dot that many spots,",
              "and your answer lands on the dots!"
            ],
            checkQuestion: { question: "What is 0.3 × 0.2?", options: ["0.6", "0.06", "6"], answer: 1 }
          },
          {
            id: "math-u3-c3-a2",
            type: "mc",
            modality: "verbal",
            title: "The Shrinking Surprise",
            question: "0.5 × 0.5 = 0.25. The answer got SMALLER than 0.5! Why?",
            options: [
              "The dragon made a mistake",
              "Multiplying by a number less than 1 means taking only PART of it — 0.5 × 0.5 is half of a half",
              "Multiplying always makes numbers bigger"
            ],
            answer: 1,
            explain: "Multiplying by 0.5 means taking HALF of something. Half of a half is a quarter (0.25). When you multiply by a number smaller than 1, the answer shrinks!"
          },
          {
            id: "math-u3-c3-a3",
            type: "story",
            modality: "story",
            title: "The Glitter Potion Order",
            pages: [
              { text: "Stellar Nine needed glitter potion for their comeback concert at the Academy. Each bottle held 0.4 litres. The stage manager, a no-nonsense calico cat with a clipboard, ordered 3 bottles. Mika did the math one step at a time: 3 × 0.4. First, ignore the dot: 3 × 4 = 12." },
              { text: "Then count decimal places in the question: 0.4 has ONE place after the dot. So hop the dot one spot in 12 to get 1.2.", question: { question: "How many litres of glitter potion in 3 bottles of 0.4 L?", options: ["12 litres", "1.2 litres", "0.12 litres"], answer: 1, explain: "3 × 4 = 12, and one decimal place in the question means one hop: 1.2 litres. Sense check: three 0.4s is a bit more than one whole. 1.2 fits!" } },
              { text: "The calico nodded and stamped the order. ALWAYS sense-check your dot hop, she said. If the answer feels way too big or way too small, the dot landed in the wrong spot. The concert glittered perfectly that night." }
            ]
          },
          {
            id: "math-u3-c3-a4",
            type: "match",
            modality: "visual",
            title: "Dot Hop Match-Up",
            instructions: "Match each multiplication to its answer. Count the decimal places to place the dot!",
            pairs: [
              ["2 × 0.3", "0.6"],
              ["4 × 0.2", "0.8"],
              ["0.5 × 0.4", "0.20"],
              ["3 × 1.5", "4.5"],
              ["0.1 × 0.1", "0.01"]
            ]
          }
        ]
      },
      {
        id: "math-u3-c4",
        title: "Dividing Decimals",
        activities: [
          {
            id: "math-u3-c4-a1",
            type: "chant",
            modality: "audio",
            title: "Slide It Whole",
            bpm: 90,
            intro: "When the divider has a dot, slide both dots the same way until the divider is whole. Chant the spell!",
            lines: [
              "Slide the dot to make it whole,",
              "slide the other — that is the goal!",
              "Then divide like you always do,",
              "the Decimal Dragons carry you through!"
            ],
            checkQuestion: { question: "What is 0.8 ÷ 0.2?", options: ["0.4", "4", "40"], answer: 1 }
          },
          {
            id: "math-u3-c4-a2",
            type: "fill",
            modality: "verbal",
            title: "Slide Both Dots",
            sentence: "To solve 1.2 ÷ 0.3, slide both dots one spot right to get 12 ÷ 3 = ___.",
            answers: [
              { value: "4", accept: ["four", "4.0"] }
            ],
            hint: "Sliding BOTH dots the same way keeps the answer fair — like both racers moving up one starting line."
          },
          {
            id: "math-u3-c4-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Potion Pour Stations",
            instructions: "Pour each big potion into small bottles. Drop each problem onto the number of bottles it fills!",
            items: [
              { id: "i1", label: "1.0 L poured into 0.5 L bottles" },
              { id: "i2", label: "0.9 L poured into 0.3 L bottles" },
              { id: "i3", label: "2.0 L poured into 0.4 L bottles" },
              { id: "i4", label: "0.6 L poured into 0.1 L bottles" }
            ],
            targets: [
              { id: "t1", label: "2 bottles 🧪🧪", accepts: ["i1"] },
              { id: "t2", label: "3 bottles 🧪🧪🧪", accepts: ["i2"] },
              { id: "t3", label: "5 bottles 🧪🧪🧪🧪🧪", accepts: ["i3"] },
              { id: "t4", label: "6 bottles 🧪🧪🧪 🧪🧪🧪", accepts: ["i4"] }
            ]
          },
          {
            id: "math-u3-c4-a4",
            type: "story",
            modality: "story",
            title: "The Ribbon Quest",
            pages: [
              { text: "For the Stellar Nine fan meet, the Academy cats had 1.5 metres of starlight ribbon. Each fan bracelet needed exactly 0.5 metres. Mika asked: how many bracelets can we make? That is a division question — 1.5 ÷ 0.5 — asking how many 0.5s fit inside 1.5." },
              { text: "Ember laid the ribbon out and the cats counted hops of 0.5 along it: 0.5... 1.0... 1.5. Three hops!", question: { question: "So what is 1.5 ÷ 0.5?", options: ["0.3", "3", "30"], answer: 1, explain: "Three pieces of 0.5 m fit exactly into 1.5 m. You can also slide both dots: 15 ÷ 5 = 3. Same answer, double-checked!" } }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "math-u4",
    subject: "math",
    title: "Integer Islands",
    emoji: "🏝️",
    gradeLevel: 7,
    order: 4,
    description: "Sail the Integer Islands, where mountains rise above the sea and caves dive below — learn the numbers under zero!",
    albertaOutcome: "Grade 7 Number strand: demonstrate an understanding of integers — representing, comparing, ordering, adding, and subtracting integers concretely, pictorially, and symbolically.",
    concepts: [
      {
        id: "math-u4-c1",
        title: "What Integers Are",
        activities: [
          {
            id: "math-u4-c1-a1",
            type: "chant",
            modality: "audio",
            title: "Above and Below Zero",
            bpm: 92,
            intro: "Integers go up AND down from zero. Chant the map of the islands!",
            lines: [
              "Zero stands in the middle of town,",
              "plus goes up and minus goes down!",
              "Cold below zero, peaks up high,",
              "integers stretch across the sky!"
            ],
            checkQuestion: { question: "It is 3 degrees BELOW zero. Which integer is that?", options: ["3", "-3", "0"], answer: 1 }
          },
          {
            id: "math-u4-c1-a2",
            type: "story",
            modality: "story",
            title: "The Elevator in Dragon Tower",
            pages: [
              { text: "Dragon Tower had a magic elevator. The buttons read: 3, 2, 1, 0 (the ground), -1, -2. Mika pressed -2 and the elevator hummed DOWNWARD, below the ground, to the crystal storage caves. Floors below ground get a minus sign — they are negative integers." },
              { text: "On the cave wall, a sign read: Temperature today, -5 degrees. Brrr! Ember puffed a tiny flame. Outside it had been +20. Negative numbers are not weird or broken — they just measure things below a zero point: cold below freezing, floors below ground, even owing coins.", question: { question: "Mika owes the snack shop 4 crystal coins. Which integer shows her coin situation?", options: ["4", "-4", "0"], answer: 1, explain: "Owing means LESS than zero coins. If she owes 4, her balance is -4. Once she earns 4 coins and pays it back, she is back to 0." } },
              { text: "The elevator dinged at floor -2. Two below ground, said the elevator in a cheerful voice. Mika grinned. Negative numbers were just the basement levels of the number world.", question: { question: "Which floor is LOWER: -1 or -2?", options: ["-1", "-2", "They are the same"], answer: 1, explain: "Floor -2 is two levels below ground, deeper down than -1. The bigger the number after the minus, the lower you are." } }
            ]
          },
          {
            id: "math-u4-c1-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Positive or Negative Island?",
            instructions: "Sort each real-life situation onto the right island!",
            items: [
              { id: "i1", label: "🌡️ 7 degrees below freezing" },
              { id: "i2", label: "🏔️ 50 metres above the sea" },
              { id: "i3", label: "🛗 Parking level 2 below ground" },
              { id: "i4", label: "🪙 Earned 5 crystal coins" },
              { id: "i5", label: "🪙 Owes 3 crystal coins" }
            ],
            targets: [
              { id: "t1", label: "Positive Island ➕ (above zero)", accepts: ["i2", "i4"] },
              { id: "t2", label: "Negative Island ➖ (below zero)", accepts: ["i1", "i3", "i5"] }
            ]
          },
          {
            id: "math-u4-c1-a4",
            type: "mc",
            modality: "verbal",
            title: "Opposites on the Map",
            question: "Every integer has an opposite the same distance from zero. What is the opposite of -6?",
            options: ["6", "-6", "0", "-7"],
            answer: 0,
            explain: "-6 is six steps BELOW zero, so its opposite is six steps ABOVE zero: +6. Opposites are mirror twins across zero."
          }
        ]
      },
      {
        id: "math-u4-c2",
        title: "Comparing and Ordering Integers",
        activities: [
          {
            id: "math-u4-c2-a1",
            type: "chant",
            modality: "audio",
            title: "Right Is Bigger",
            bpm: 96,
            intro: "On the number line, direction decides everything. Chant the rule!",
            lines: [
              "Further right means bigger size,",
              "further left means smaller — surprise!",
              "Negative four is less than negative two,",
              "closer to zero wins — it is true!"
            ],
            checkQuestion: { question: "Which is bigger: -2 or -5?", options: ["-5", "-2", "They are equal"], answer: 1 }
          },
          {
            id: "math-u4-c2-a2",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Number Line Harbour",
            instructions: "Dock each ship at its harbour on the number line. Remember: zero is the middle of the map!",
            items: [
              { id: "i1", label: "⛵ -3" },
              { id: "i2", label: "⛵ -1" },
              { id: "i3", label: "⛵ 0" },
              { id: "i4", label: "⛵ 2" }
            ],
            targets: [
              { id: "t1", label: "⬅️ -3 ——|——|——|——|——|—— far left harbour", accepts: ["i1"] },
              { id: "t2", label: "——|—— -1: one step left of zero", accepts: ["i2"] },
              { id: "t3", label: "——|—— 0: the middle harbour", accepts: ["i3"] },
              { id: "t4", label: "——|—— +2: two steps right of zero ➡️", accepts: ["i4"] }
            ]
          },
          {
            id: "math-u4-c2-a3",
            type: "match",
            modality: "visual",
            title: "Temperature Battle",
            instructions: "Match each pair of island temperatures to the WARMER one!",
            pairs: [
              ["-1 or -7", "-1 is warmer"],
              ["3 or -3", "3 is warmer"],
              ["-10 or 0", "0 is warmer"],
              ["-2 or -5", "-2 is warmer"],
              ["1 or -8", "1 is warmer"]
            ]
          },
          {
            id: "math-u4-c2-a4",
            type: "fill",
            modality: "verbal",
            title: "Order the Quest Camps",
            sentence: "Ordering -4, 2, and -1 from coldest to warmest: ___, then ___, then 2.",
            answers: [
              { value: "-4", accept: ["negative 4", "minus 4", "negative four", "minus four"] },
              { value: "-1", accept: ["negative 1", "minus 1", "negative one", "minus one"] }
            ],
            hint: "Coldest is furthest LEFT on the number line. -4 is further left than -1."
          }
        ]
      },
      {
        id: "math-u4-c3",
        title: "Adding Integers",
        activities: [
          {
            id: "math-u4-c3-a1",
            type: "chant",
            modality: "audio",
            title: "The Sign Battle Chant",
            bpm: 94,
            intro: "Adding integers is a tug-of-war between plus and minus teams. Chant the battle rules!",
            lines: [
              "Same signs? Add and keep the sign!",
              "Different signs? Subtract — you are fine!",
              "Whichever team brought more to show,",
              "that team's sign is the one to go!"
            ],
            checkQuestion: { question: "What is -3 + 5?", options: ["-2", "2", "8"], answer: 1 }
          },
          {
            id: "math-u4-c3-a2",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Walk the Number Line",
            instructions: "Start at the first number, then walk: plus means step RIGHT, minus means step LEFT. Drop each journey onto where it ends!",
            items: [
              { id: "i1", label: "Start at 2, add 3 (walk right ➡️➡️➡️)" },
              { id: "i2", label: "Start at -1, add 4 (walk right ➡️➡️➡️➡️)" },
              { id: "i3", label: "Start at 3, add -5 (walk left ⬅️ five steps)" },
              { id: "i4", label: "Start at -2, add -2 (walk left ⬅️⬅️)" }
            ],
            targets: [
              { id: "t1", label: "You end at 5", accepts: ["i1"] },
              { id: "t2", label: "You end at 3", accepts: ["i2"] },
              { id: "t3", label: "You end at -2", accepts: ["i3"] },
              { id: "t4", label: "You end at -4", accepts: ["i4"] }
            ]
          },
          {
            id: "math-u4-c3-a3",
            type: "mc",
            modality: "verbal",
            title: "Zero Pair Magic",
            question: "Ember holds one fire token 🔴 (+1) and one ice token 🔵 (-1). Together they fizzle into nothing! So what is 4 + (-4)?",
            options: ["8", "-8", "0", "4"],
            answer: 2,
            explain: "Every +1 pairs with a -1 and they cancel: 🔴🔵 🔴🔵 🔴🔵 🔴🔵 — four zero pairs, nothing left. Opposites always add to zero!"
          },
          {
            id: "math-u4-c3-a4",
            type: "dictation",
            modality: "writing",
            title: "Explain the Tug-of-War",
            prompt: "Explain WHY -3 + 5 = 2. You can use tokens, temperature, or walking on a number line. Say it out loud or type it.",
            expectedKeywords: ["cancel", "left", "zero"],
            minWords: 8,
            modelAnswer: "Three minus tokens cancel three of the plus tokens to make zero pairs, and 2 plus tokens are left over. Or: start at -3 on the number line and walk 5 steps right — you pass zero and land on 2."
          }
        ]
      },
      {
        id: "math-u4-c4",
        title: "Subtracting Integers",
        activities: [
          {
            id: "math-u4-c4-a1",
            type: "chant",
            modality: "audio",
            title: "Flip It to a Plus",
            bpm: 92,
            intro: "Subtracting a negative is the famous double-flip spell. Chant it until it sticks!",
            lines: [
              "Subtracting a negative? Do not groan —",
              "flip it to adding, change its tone!",
              "Minus a minus turns to plus,",
              "chant it loud on the Stellar Nine bus!"
            ],
            checkQuestion: { question: "What is 4 - (-2)?", options: ["2", "6", "-6"], answer: 1 }
          },
          {
            id: "math-u4-c4-a2",
            type: "fill",
            modality: "verbal",
            title: "The Double-Flip Spell",
            sentence: "5 - (-3) flips into 5 + 3, which equals ___. And 2 - (-1) flips into 2 + 1, which equals ___.",
            answers: [
              { value: "8", accept: ["eight"] },
              { value: "3", accept: ["three"] }
            ],
            hint: "Minus a minus turns to plus — flip it, then just add!"
          },
          {
            id: "math-u4-c4-a3",
            type: "story",
            modality: "story",
            title: "The Frost Cave Rescue",
            pages: [
              { text: "A hatchling was stuck in the Frost Cave! The cave thermometer read -2 degrees. Mika cast a warming spell that REMOVED 3 degrees of cold — in math language, that is -2 - (-3). Removing cold makes things warmer, so subtracting a negative moves you UP the thermometer." },
              { text: "Mika pictured it: start at -2 and climb 3 steps up: -1... 0... 1!", question: { question: "So what is -2 - (-3)?", options: ["-5", "1", "5"], answer: 1, explain: "Removing 3 degrees of cold = adding 3 degrees of warmth. -2 + 3 = 1. The cave warmed to +1 and the hatchling flapped out happily!" } },
              { text: "Back at the Academy, Whisker Sage wrote the rule on the crystal board: subtracting an integer is the same as ADDING its opposite. So 6 - 9 is the same as 6 + (-9), which lands at -3. One rule, every problem." }
            ]
          },
          {
            id: "math-u4-c4-a4",
            type: "match",
            modality: "visual",
            title: "Flip and Solve Match",
            instructions: "Match each subtraction to its answer. Flip minus-a-minus into a plus first!",
            pairs: [
              ["3 - (-2)", "5"],
              ["1 - (-4)", "5 as well!"],
              ["-1 - (-1)", "0"],
              ["5 - 8", "-3"],
              ["-2 - 3", "-5"]
            ]
          }
        ]
      }
    ]
  }
];
