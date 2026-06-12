export default [
  {
    id: "math-u5",
    subject: "math",
    title: "Ratio Realm",
    emoji: "⚖️",
    gradeLevel: 7,
    order: 5,
    description: "Compare cats to dragons, sniff out the best potion deals, and unlock the secret of percent!",
    albertaOutcome: "Alberta Grade 7 Number strand: ratios, rates, percent, and fraction-decimal-percent connections.",
    concepts: [
      {
        id: "math-u5-c1",
        title: "Ratios: Part-to-Part and Part-to-Whole",
        activities: [
          {
            id: "math-u5-c1-a1",
            type: "chant",
            modality: "audio",
            title: "The Ratio Ride Chant",
            bpm: 92,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Two cats, three dragons, side by side,",
              "Two to three is the ratio ride!",
              "Part to part or part to whole,",
              "Count each group, that is your goal!"
            ],
            checkQuestion: {
              question: "There are 2 cats and 3 dragons. What is the ratio of cats to dragons?",
              options: ["2 to 3", "3 to 2", "5 to 2"],
              answer: 0
            }
          },
          {
            id: "math-u5-c1-a2",
            type: "mc",
            modality: "verbal",
            title: "Hatchling Headcount",
            question: "In the dragon nursery there are 3 fire hatchlings 🔥🔥🔥 and 5 ice hatchlings ❄️❄️❄️❄️❄️. That is 8 hatchlings in ALL. What is the ratio of fire hatchlings to ALL hatchlings?",
            options: ["3 to 5", "3 to 8", "5 to 3", "8 to 3"],
            answer: 1,
            explain: "Part-to-WHOLE means you compare one group to everything. 3 fire hatchlings out of 8 total, so it is 3 to 8. (3 to 5 would be part-to-part!)"
          },
          {
            id: "math-u5-c1-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Sort the Ratio Scrolls",
            instructions: "The academy library is a mess! Sort each ratio scroll into the right shelf. The class has 4 cats 🐱 and 6 dragons 🐉, which is 10 students total.",
            items: [
              { id: "i1", label: "cats to dragons = 4 to 6" },
              { id: "i2", label: "dragons to cats = 6 to 4" },
              { id: "i3", label: "cats to ALL students = 4 to 10" },
              { id: "i4", label: "dragons to ALL students = 6 to 10" }
            ],
            targets: [
              { id: "t1", label: "Part-to-Part shelf (group vs group)", accepts: ["i1", "i2"] },
              { id: "t2", label: "Part-to-Whole shelf (group vs everyone)", accepts: ["i3", "i4"] }
            ]
          },
          {
            id: "math-u5-c1-a4",
            type: "match",
            modality: "visual",
            title: "Match the Picture to the Ratio",
            instructions: "Match each picture of academy pets to its ratio!",
            pairs: [
              ["🐱🐱🐉", "cats to dragons = 2 to 1"],
              ["🐱🐉🐉🐉", "cats to dragons = 1 to 3"],
              ["🐱🐱🐉🐉", "cats to dragons = 2 to 2"],
              ["🐱🐱🐱🐱🐉", "cats to dragons = 4 to 1"]
            ]
          },
          {
            id: "math-u5-c1-a5",
            type: "dictation",
            modality: "writing",
            title: "Explain It Like a Ratio Master",
            prompt: "A potion recipe uses 2 moon petals and 5 star berries. Explain WHY the ratio 2 to 5 is NOT the same as the ratio 5 to 2. Say your answer out loud or type it.",
            expectedKeywords: ["order", "first", "petals", "different"],
            minWords: 10,
            modelAnswer: "The order matters. 2 to 5 means 2 petals for every 5 berries, but 5 to 2 would mean 5 petals for every 2 berries. That would make a totally different potion."
          }
        ]
      },
      {
        id: "math-u5-c2",
        title: "Unit Rates: Best Deal at the Potion Shop",
        activities: [
          {
            id: "math-u5-c2-a1",
            type: "chant",
            modality: "audio",
            title: "Price for One Chant",
            bpm: 96,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Price for ONE, that is the unit rate,",
              "Divide it down and do not wait!",
              "Best deal wins at the potion shop,",
              "Compare for one, then shop till you drop!"
            ],
            checkQuestion: {
              question: "6 potions cost $12. What does ONE potion cost?",
              options: ["$2", "$6", "$12"],
              answer: 0
            }
          },
          {
            id: "math-u5-c2-a2",
            type: "mc",
            modality: "verbal",
            title: "Whisker's Potion Bargain",
            question: "Whisker the shop cat 🐱 sells 4 healing potions for $20. Step 1: find the price for ONE potion. What is it? (Hint: $20 shared into 4 equal piles 💰💰💰💰)",
            options: ["$4", "$5", "$10", "$20"],
            answer: 1,
            explain: "Divide the total by how many: $20 ÷ 4 = $5. One potion costs $5. That is the unit rate!"
          },
          {
            id: "math-u5-c2-a3",
            type: "story",
            modality: "story",
            title: "The Great Potion Price-Off",
            pages: [
              {
                text: "Mira the demigod-in-training needed dragon treats before the big quest. Two shops sold them. Paws and Potions had a sign: 3 treats for $6. The Scaly Cauldron had a sign: 5 treats for $15. Mira tapped her chin. \"Hmm. I cannot compare these yet. The numbers of treats are different!\""
              },
              {
                text: "Her cat familiar, Nori, flicked her tail. \"Find the price for just ONE treat at each shop. That makes it fair.\" Mira tried the first shop: $6 split between 3 treats. 🍪🍪🍪 with $2 on each one.",
                question: {
                  question: "At Paws and Potions, what does ONE treat cost?",
                  options: ["$1", "$2", "$3"],
                  answer: 1,
                  explain: "$6 ÷ 3 treats = $2 for each treat."
                }
              },
              {
                text: "Next, The Scaly Cauldron: $15 split between 5 treats. 🍪🍪🍪🍪🍪 with $3 on each one. Mira grinned. \"Now I can compare! $2 each beats $3 each!\"",
                question: {
                  question: "Which shop has the better deal?",
                  options: ["Paws and Potions ($2 each)", "The Scaly Cauldron ($3 each)", "They are the same"],
                  answer: 0,
                  explain: "Once you know the price for ONE, you just pick the smaller number. $2 is less than $3, so Paws and Potions wins!"
                }
              }
            ]
          },
          {
            id: "math-u5-c2-a4",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Stock the Bargain Shelf",
            instructions: "Find the unit rate for each deal, then place it on the right shelf. Take it one deal at a time!",
            items: [
              { id: "i1", label: "2 crystals for $4 ($2 each)" },
              { id: "i2", label: "5 crystals for $10 ($2 each)" },
              { id: "i3", label: "3 crystals for $9 ($3 each)" },
              { id: "i4", label: "4 crystals for $12 ($3 each)" }
            ],
            targets: [
              { id: "t1", label: "Bargain shelf: $2 per crystal", accepts: ["i1", "i2"] },
              { id: "t2", label: "Pricey shelf: $3 per crystal", accepts: ["i3", "i4"] }
            ]
          }
        ]
      },
      {
        id: "math-u5-c3",
        title: "What Percent Means: Out of 100",
        activities: [
          {
            id: "math-u5-c3-a1",
            type: "chant",
            modality: "audio",
            title: "Out of One Hundred Chant",
            bpm: 90,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Percent means out of one hundred, hey!",
              "Fifty percent is half the way!",
              "A hundred percent? The whole thing is mine,",
              "Like every last seat at a Stellar Nine line!"
            ],
            checkQuestion: {
              question: "What does 50% mean?",
              options: ["50 out of 100, which is half", "50 out of 50", "5 out of 100"],
              answer: 0
            }
          },
          {
            id: "math-u5-c3-a2",
            type: "fill",
            modality: "verbal",
            title: "The Crystal Grid",
            sentence: "Imagine a magic grid of 100 tiny crystals. If 25 of them glow ✨, then ___ percent of the grid is glowing. The word percent means out of ___.",
            answers: [
              { value: "25", accept: ["twenty-five", "twenty five"] },
              { value: "100", accept: ["one hundred", "a hundred", "hundred"] }
            ],
            hint: "Percent literally means \"out of 100.\" Count the glowing crystals out of 100."
          },
          {
            id: "math-u5-c3-a3",
            type: "match",
            modality: "visual",
            title: "Glow-Grid Match",
            instructions: "Each grid has 10 crystals. Match the picture to its percent! (Hint: each crystal in a 10-grid is worth 10%.)",
            pairs: [
              ["✨⬛⬛⬛⬛⬛⬛⬛⬛⬛", "10%"],
              ["✨✨✨✨✨⬛⬛⬛⬛⬛", "50%"],
              ["✨✨✨✨✨✨✨✨✨⬛", "90%"],
              ["✨✨✨✨✨✨✨✨✨✨", "100%"],
              ["⬛⬛⬛⬛⬛⬛⬛⬛⬛⬛", "0%"]
            ]
          },
          {
            id: "math-u5-c3-a4",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Charge the Dragon Eggs",
            instructions: "Each dragon egg shows how charged it is with magic. Sort the eggs: less than half charged, exactly half, or more than half. Remember: half = 50%.",
            items: [
              { id: "i1", label: "Egg at 20% 🥚" },
              { id: "i2", label: "Egg at 50% 🥚" },
              { id: "i3", label: "Egg at 75% 🥚" },
              { id: "i4", label: "Egg at 100% 🐉" },
              { id: "i5", label: "Egg at 30% 🥚" }
            ],
            targets: [
              { id: "t1", label: "Less than half charged", accepts: ["i1", "i5"] },
              { id: "t2", label: "Exactly half charged", accepts: ["i2"] },
              { id: "t3", label: "More than half charged", accepts: ["i3", "i4"] }
            ]
          }
        ]
      },
      {
        id: "math-u5-c4",
        title: "Percent of a Number",
        activities: [
          {
            id: "math-u5-c4-a1",
            type: "chant",
            modality: "audio",
            title: "The Ten Percent Trick Chant",
            bpm: 94,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Ten percent? Divide by ten!",
              "Find that first, then build again!",
              "Twenty percent is ten times two,",
              "Stack it up and the answer is you!"
            ],
            checkQuestion: {
              question: "What is 10% of 50?",
              options: ["5", "10", "25"],
              answer: 0
            }
          },
          {
            id: "math-u5-c4-a2",
            type: "mc",
            modality: "verbal",
            title: "Stellar Nine Ticket Sale",
            question: "Stellar Nine concert tickets cost $40, but academy students get 50% off! Step 1: 50% means HALF. So what is 50% of $40?",
            options: ["$10", "$20", "$30", "$40"],
            answer: 1,
            explain: "50% is half, and half of $40 is $20. Picture $40 as 💰💰💰💰 (four $10 coins) and take half: 💰💰. You save $20!"
          },
          {
            id: "math-u5-c4-a3",
            type: "story",
            modality: "story",
            title: "The 10% Trick at Dragon Camp",
            pages: [
              {
                text: "At Dragon Camp, Coach Emberclaw announced: \"There are 30 hatchlings here. Today, 10% of them will learn to fly!\" Mira froze. Percent of a number? Then she remembered Nori's trick: 10% just means divide by 10. One step. That is all."
              },
              {
                text: "Mira whispered: \"30 divided by 10 is 3.\" So 3 hatchlings would fly today! 🐉🐉🐉 Coach Emberclaw winked. \"Correct! And tomorrow, 20% of the 30 hatchlings will fly. Use the trick twice: find 10%, then double it.\"",
                question: {
                  question: "10% of 30 is 3. So what is 20% of 30?",
                  options: ["4", "6", "9"],
                  answer: 1,
                  explain: "20% is just two 10% pieces. 3 + 3 = 6 hatchlings. Find 10% first, then build!"
                }
              },
              {
                text: "By day three, Mira was unstoppable. \"30% of 30? That is three pieces of 10%: 3 + 3 + 3 = 9!\" Coach Emberclaw roared with pride. The 10% trick turned a scary spell into one tiny step at a time.",
                question: {
                  question: "What is the FIRST step to find 30% of any number?",
                  options: ["Multiply by 30", "Find 10% by dividing by 10", "Add 30"],
                  answer: 1,
                  explain: "Always find 10% first (divide by 10). Then stack up as many 10% pieces as you need."
                }
              }
            ]
          },
          {
            id: "math-u5-c4-a4",
            type: "dictation",
            modality: "writing",
            title: "Teach the Hatchling",
            prompt: "A baby dragon is confused. Explain WHY finding 10% of a number is the same as dividing by 10. Say your answer out loud or type it.",
            expectedKeywords: ["100", "ten", "divide", "equal"],
            minWords: 10,
            modelAnswer: "Percent means out of 100, and 10 out of 100 is the same as 1 out of 10. So 10% is one tenth, and to find one tenth you divide the number into 10 equal pieces and take one."
          }
        ]
      },
      {
        id: "math-u5-c5",
        title: "Fraction-Decimal-Percent: Three Names, One Value",
        activities: [
          {
            id: "math-u5-c5-a1",
            type: "chant",
            modality: "audio",
            title: "Three Names, One Value Chant",
            bpm: 95,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "One half, point five, and fifty percent,",
              "Three names, one value, money well spent!",
              "One fourth, point two five, twenty-five too,",
              "Same magic amount in all that you do!"
            ],
            checkQuestion: {
              question: "Which three are the SAME amount?",
              options: ["1/2, 0.5, 50%", "1/2, 0.2, 20%", "1/4, 0.5, 25%"],
              answer: 0
            }
          },
          {
            id: "math-u5-c5-a2",
            type: "match",
            modality: "visual",
            title: "The Shapeshifter Spell",
            instructions: "Every value at the academy can shapeshift into three forms! Match the fraction to its decimal-and-percent twin.",
            pairs: [
              ["1/2", "0.5 = 50%"],
              ["1/4", "0.25 = 25%"],
              ["3/4", "0.75 = 75%"],
              ["1/10", "0.1 = 10%"],
              ["1/1 (the whole thing)", "1.0 = 100%"]
            ]
          },
          {
            id: "math-u5-c5-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Sort Into the Twin Cauldrons",
            instructions: "These shapeshifted values fell out of their cauldrons! Each cauldron holds ONE value written three ways. Put each label in its matching cauldron.",
            items: [
              { id: "i1", label: "0.5" },
              { id: "i2", label: "50%" },
              { id: "i3", label: "0.25" },
              { id: "i4", label: "25%" },
              { id: "i5", label: "0.75" },
              { id: "i6", label: "75%" }
            ],
            targets: [
              { id: "t1", label: "Cauldron 1/2 (half full 🧪)", accepts: ["i1", "i2"] },
              { id: "t2", label: "Cauldron 1/4 (quarter full 🧪)", accepts: ["i3", "i4"] },
              { id: "t3", label: "Cauldron 3/4 (almost full 🧪)", accepts: ["i5", "i6"] }
            ]
          },
          {
            id: "math-u5-c5-a4",
            type: "fill",
            modality: "verbal",
            title: "Complete the Triple",
            sentence: "Nori the cat ate 1/2 of her tuna. As a decimal that is 0.5, and as a percent that is ___%. Later she drank 1/4 of her milk, which is ___% of it.",
            answers: [
              { value: "50", accept: ["fifty", "50%"] },
              { value: "25", accept: ["twenty-five", "twenty five", "25%"] }
            ],
            hint: "Half of 100 is 50. A quarter of 100 is 25. Percent always thinks in 100s!"
          }
        ]
      }
    ]
  },
  {
    id: "math-u6",
    subject: "math",
    title: "Algebra Academy",
    emoji: "✨",
    gradeLevel: 7,
    order: 6,
    description: "Letters that hide mystery numbers, secret expression spells, and the great balancing scale!",
    albertaOutcome: "Alberta Grade 7 Algebra strand: variables, expressions, evaluating expressions, and one-step equations.",
    concepts: [
      {
        id: "math-u6-c1",
        title: "Patterns and Variables: The Mystery Number",
        activities: [
          {
            id: "math-u6-c1-a1",
            type: "chant",
            modality: "audio",
            title: "Mystery Box Chant",
            bpm: 92,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "A letter in math is a mystery box,",
              "It hides a number like a sneaky fox!",
              "x or n, whatever you see,",
              "Find what fits and set it free!"
            ],
            checkQuestion: {
              question: "In math, what does a letter like x stand for?",
              options: ["A mystery number we can find", "The letter grade you got", "Nothing at all"],
              answer: 0
            }
          },
          {
            id: "math-u6-c1-a2",
            type: "story",
            modality: "story",
            title: "The Sneaky Fox of Algebra Hall",
            pages: [
              {
                text: "A sneaky fox had been stealing dragon treats from Algebra Hall! Every note he left said the same thing: \"I took x treats. Heh heh.\" Mira frowned. \"x? That is not a number!\" Professor Pawsworth purred, \"Exactly. x is a mystery box. It HOLDS a number — we just have to figure out which one.\""
              },
              {
                text: "Pawsworth showed her a clue: \"There were 10 treats. Now there are 7. So 10 minus x equals 7.\" Mira pictured the treats: 🍪🍪🍪🍪🍪🍪🍪🍪🍪🍪 became 🍪🍪🍪🍪🍪🍪🍪. \"How many vanished?\"",
                question: {
                  question: "10 treats became 7 treats. What number is hiding inside x?",
                  options: ["2", "3", "7"],
                  answer: 1,
                  explain: "10 − 3 = 7, so the fox took 3 treats. The mystery box x was holding a 3 the whole time!"
                }
              },
              {
                text: "\"You opened the mystery box!\" Pawsworth cheered. \"That is all a variable is — a letter saving a seat for a number.\" The fox, caught crumb-pawed, had to return all 3 treats and join the academy as a math tutor. He turned out to be very good at it.",
                question: {
                  question: "Why do mathematicians use letters like x?",
                  options: ["To make math look scary", "To hold the place of a number we do not know yet", "Because they ran out of numbers"],
                  answer: 1,
                  explain: "A variable is just a placeholder. It saves a seat for the mystery number until we figure it out!"
                }
              }
            ]
          },
          {
            id: "math-u6-c1-a3",
            type: "mc",
            modality: "verbal",
            title: "Crack the Pattern Code",
            question: "The dragon eggs hatch in a pattern: 2, 4, 6, 8, ... 🥚🥚 then 🥚🥚🥚🥚 and so on. The rule is \"2 times n\" where n is the day number. How many eggs hatch on day 5?",
            options: ["7", "10", "12", "25"],
            answer: 1,
            explain: "Put 5 into the mystery box: 2 × 5 = 10. The rule 2 × n works for ANY day — that is the power of a variable!"
          },
          {
            id: "math-u6-c1-a4",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Open the Mystery Boxes",
            instructions: "Each mystery box has a clue. Figure out what number is hiding inside, one box at a time, and place it with the right number.",
            items: [
              { id: "i1", label: "x + 2 = 5, so x is..." },
              { id: "i2", label: "x + 1 = 11, so x is..." },
              { id: "i3", label: "x − 1 = 2, so x is..." },
              { id: "i4", label: "2 × x = 20, so x is..." }
            ],
            targets: [
              { id: "t1", label: "The number 3 📦", accepts: ["i1", "i3"] },
              { id: "t2", label: "The number 10 📦", accepts: ["i2", "i4"] }
            ]
          }
        ]
      },
      {
        id: "math-u6-c2",
        title: "Writing Expressions from Words",
        activities: [
          {
            id: "math-u6-c2-a1",
            type: "chant",
            modality: "audio",
            title: "Words to Spells Chant",
            bpm: 95,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "More than means plus, less than means minus,",
              "Times means multiply, words cannot blind us!",
              "Turn the story into a spell,",
              "n plus three, you wrote it well!"
            ],
            checkQuestion: {
              question: "How do you write \"3 more than a number n\" as math?",
              options: ["n + 3", "n − 3", "3 × n"],
              answer: 0
            }
          },
          {
            id: "math-u6-c2-a2",
            type: "match",
            modality: "visual",
            title: "Spellbook Translation",
            instructions: "Match each word-spell to its math-spell! n is the mystery number.",
            pairs: [
              ["5 more than n", "n + 5"],
              ["5 less than n", "n − 5"],
              ["double n", "2 × n"],
              ["n split into 2 equal parts", "n ÷ 2"],
              ["10 more than n", "n + 10"]
            ]
          },
          {
            id: "math-u6-c2-a3",
            type: "fill",
            modality: "verbal",
            title: "Write the Treat Spell",
            sentence: "Nori has n treats. Mira gives her 4 more. Now Nori has n ___ 4 treats. If instead a fox DOUBLED her treats, she would have 2 ___ n treats.",
            answers: [
              { value: "+", accept: ["plus", "add", "+4"] },
              { value: "×", accept: ["times", "x", "*", "multiplied by"] }
            ],
            hint: "\"More\" means add. \"Double\" means 2 times as many."
          },
          {
            id: "math-u6-c2-a4",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Sort the Word Spells",
            instructions: "The spellbook pages got shuffled! Sort each word phrase under the right math symbol.",
            items: [
              { id: "i1", label: "7 more than n" },
              { id: "i2", label: "n increased by 2" },
              { id: "i3", label: "4 less than n" },
              { id: "i4", label: "n decreased by 6" },
              { id: "i5", label: "triple n" },
              { id: "i6", label: "n times 5" }
            ],
            targets: [
              { id: "t1", label: "Plus spells ➕", accepts: ["i1", "i2"] },
              { id: "t2", label: "Minus spells ➖", accepts: ["i3", "i4"] },
              { id: "t3", label: "Times spells ✖️", accepts: ["i5", "i6"] }
            ]
          }
        ]
      },
      {
        id: "math-u6-c3",
        title: "Evaluating Expressions",
        activities: [
          {
            id: "math-u6-c3-a1",
            type: "chant",
            modality: "audio",
            title: "Swap and Solve Chant",
            bpm: 94,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Swap the letter for what you know,",
              "Then do the math and watch it go!",
              "If n is four, then n plus three",
              "Is four plus three, that is seven, whee!"
            ],
            checkQuestion: {
              question: "If n = 4, what is n + 3?",
              options: ["7", "12", "43"],
              answer: 0
            }
          },
          {
            id: "math-u6-c3-a2",
            type: "mc",
            modality: "verbal",
            title: "Power Up the Lightstick",
            question: "Your Stellar Nine lightstick glows with power 3 × n, where n is how many fans chant with you. Step 1: tonight n = 5 fans. Swap n for 5. What is 3 × 5?",
            options: ["8", "15", "35", "53"],
            answer: 1,
            explain: "Swap the letter for the number: 3 × n becomes 3 × 5 = 15. The lightstick glows at power 15! ✨"
          },
          {
            id: "math-u6-c3-a3",
            type: "match",
            modality: "visual",
            title: "Crystal Power Readings",
            instructions: "Every crystal has the power n = 10 today. Match each expression to its value!",
            pairs: [
              ["n + 5", "15"],
              ["n − 3", "7"],
              ["2 × n", "20"],
              ["n ÷ 2", "5"],
              ["n + n", "20 (same as 2 × n!)"]
            ]
          },
          {
            id: "math-u6-c3-a4",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Feed the Hatchlings",
            instructions: "Each hatchling eats d treats a day, and today d = 2. Swap d for 2 in each feeding spell, then place it in the right basket. One swap at a time!",
            items: [
              { id: "i1", label: "d + 2" },
              { id: "i2", label: "2 × d" },
              { id: "i3", label: "d + 4" },
              { id: "i4", label: "3 × d" }
            ],
            targets: [
              { id: "t1", label: "Basket of 4 treats 🧺", accepts: ["i1", "i2"] },
              { id: "t2", label: "Basket of 6 treats 🧺", accepts: ["i3", "i4"] }
            ]
          }
        ]
      },
      {
        id: "math-u6-c4",
        title: "One-Step Equations: Keep the Scale Balanced",
        activities: [
          {
            id: "math-u6-c4-a1",
            type: "chant",
            modality: "audio",
            title: "Balance Scale Chant",
            bpm: 90,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Keep it balanced, keep it fair,",
              "What you do here, do it there!",
              "Take three away from either side,",
              "The scale stays level, x cannot hide!"
            ],
            checkQuestion: {
              question: "To solve x + 3 = 10, what do you do to BOTH sides?",
              options: ["Take away 3", "Add 3", "Nothing"],
              answer: 0
            }
          },
          {
            id: "math-u6-c4-a2",
            type: "story",
            modality: "story",
            title: "The Golden Scale of Pawsworth",
            pages: [
              {
                text: "In the heart of Algebra Academy stood a golden scale ⚖️. Professor Pawsworth placed a mystery box and 2 gems on the left pan, and 6 gems on the right pan. The scale sat perfectly level. \"The scale is balanced,\" he said. \"That means both sides weigh the SAME. In math: x + 2 = 6.\""
              },
              {
                text: "\"To find x, we must get the box ALONE,\" said Pawsworth. \"But here is the golden rule: whatever you do to one side, you MUST do to the other, or the scale tips and the magic breaks.\" Mira lifted 2 gems off the left pan... and the scale began to tip!",
                question: {
                  question: "Mira took 2 gems off the LEFT side. What must she do to keep the scale balanced?",
                  options: ["Take 2 gems off the right side too", "Add 2 gems to the left side", "Shake the scale"],
                  answer: 0,
                  explain: "The golden rule: do the SAME thing to both sides. Take 2 from the left, take 2 from the right."
                }
              },
              {
                text: "Mira removed 2 gems from the right side too. The scale leveled out. Now the box sat alone on the left, and 4 gems sat on the right. \"x = 4!\" she shouted. The box clicked open — and inside were exactly 4 gems. The scale glowed with approval. ✨",
                question: {
                  question: "Solve this one: the scale shows x + 5 = 9. What is x?",
                  options: ["3", "4", "14"],
                  answer: 1,
                  explain: "Take 5 off BOTH sides: x = 9 − 5 = 4. The box holds 4 gems!"
                }
              }
            ]
          },
          {
            id: "math-u6-c4-a3",
            type: "fill",
            modality: "verbal",
            title: "One Step to Freedom",
            sentence: "To solve x + 4 = 10, take away ___ from both sides. That leaves x = ___.",
            answers: [
              { value: "4", accept: ["four"] },
              { value: "6", accept: ["six"] }
            ],
            hint: "Undo the + 4 by taking 4 away — from BOTH sides. 10 − 4 = ?"
          },
          {
            id: "math-u6-c4-a4",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Match Equations to Their Mystery Numbers",
            instructions: "Solve each scale puzzle one step at a time, then place it on the answer it belongs to.",
            items: [
              { id: "i1", label: "x + 1 = 6" },
              { id: "i2", label: "x − 2 = 3" },
              { id: "i3", label: "x + 3 = 13" },
              { id: "i4", label: "2 × x = 20" }
            ],
            targets: [
              { id: "t1", label: "x = 5", accepts: ["i1", "i2"] },
              { id: "t2", label: "x = 10", accepts: ["i3", "i4"] }
            ]
          },
          {
            id: "math-u6-c4-a5",
            type: "dictation",
            modality: "writing",
            title: "Explain the Golden Rule",
            prompt: "Explain WHY you must do the same thing to BOTH sides of an equation. What happens to the balance scale if you only change one side? Say your answer out loud or type it.",
            expectedKeywords: ["both", "balance", "same", "equal"],
            minWords: 10,
            modelAnswer: "An equation is like a balanced scale where both sides are equal. If you only change one side, the scale tips and the two sides are not equal anymore. Doing the same thing to both sides keeps them balanced and equal."
          }
        ]
      }
    ]
  },
  {
    id: "math-u7",
    subject: "math",
    title: "Geometry Guild",
    emoji: "📐",
    gradeLevel: 7,
    order: 7,
    description: "Measure dragon training fields, wrap spells around circles, and read treasure maps like a true guild explorer!",
    albertaOutcome: "Alberta Grade 7 Geometry and Measurement strands: area of parallelograms, triangles and circles, circle properties, and the Cartesian plane.",
    concepts: [
      {
        id: "math-u7-c1",
        title: "Area of Parallelograms and Triangles",
        activities: [
          {
            id: "math-u7-c1-a1",
            type: "chant",
            modality: "audio",
            title: "Base Times Height Chant",
            bpm: 92,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Base times height, the parallelogram way!",
              "Slide it to a rectangle, hip-hooray!",
              "A triangle is half, so cut it in two,",
              "Base times height then half will do!"
            ],
            checkQuestion: {
              question: "A parallelogram has base 6 and height 4. What is its area?",
              options: ["10", "24", "12"],
              answer: 1
            }
          },
          {
            id: "math-u7-c1-a2",
            type: "mc",
            modality: "verbal",
            title: "The Dragon Training Field",
            question: "The dragon training field is a parallelogram (a pushed-over rectangle ▱). Its base is 10 metres and its height is 5 metres. Step 1: area = base × height. What is the area?",
            options: ["15 square metres", "50 square metres", "25 square metres", "100 square metres"],
            answer: 1,
            explain: "Base × height: 10 × 5 = 50 square metres. Imagine sliding the slanted end over — it becomes a 10-by-5 rectangle. Same space inside!"
          },
          {
            id: "math-u7-c1-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Guild Banner Workshop",
            instructions: "The guild is sewing banners. Find each banner's area one step at a time, then hang it on the right hook. Remember: triangle = base × height ÷ 2.",
            items: [
              { id: "i1", label: "▱ Parallelogram: base 4, height 5" },
              { id: "i2", label: "🔺 Triangle: base 8, height 5" },
              { id: "i3", label: "▱ Parallelogram: base 5, height 2" },
              { id: "i4", label: "🔺 Triangle: base 4, height 5" }
            ],
            targets: [
              { id: "t1", label: "Area = 20 hook", accepts: ["i1", "i2"] },
              { id: "t2", label: "Area = 10 hook", accepts: ["i3", "i4"] }
            ]
          },
          {
            id: "math-u7-c1-a4",
            type: "match",
            modality: "visual",
            title: "Shape Spell Match",
            instructions: "Match each shape fact to its meaning!",
            pairs: [
              ["Area of a parallelogram ▱", "base × height"],
              ["Area of a triangle 🔺", "base × height ÷ 2"],
              ["Why divide by 2 for a triangle?", "A triangle is half of a parallelogram"],
              ["Triangle: base 6, height 2", "Area = 6"],
              ["Parallelogram: base 6, height 2", "Area = 12"]
            ]
          }
        ]
      },
      {
        id: "math-u7-c2",
        title: "Circles: Radius, Diameter, Circumference",
        activities: [
          {
            id: "math-u7-c2-a1",
            type: "chant",
            modality: "audio",
            title: "Circumference Chant",
            bpm: 96,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Circumference, circumference, pi times d!",
              "Wrap around the circle, easy as can be!",
              "Radius doubled gives you d,",
              "Centre to edge times two, you see!"
            ],
            checkQuestion: {
              question: "How do you find the circumference of a circle?",
              options: ["pi × diameter", "diameter × 2", "radius + pi"],
              answer: 0
            }
          },
          {
            id: "math-u7-c2-a2",
            type: "fill",
            modality: "verbal",
            title: "The Cat's Collar",
            sentence: "The radius goes from the centre to the edge. The diameter goes ALL the way across through the centre, so the diameter is ___ times the radius. If a circle's radius is 3 cm, its diameter is ___ cm.",
            answers: [
              { value: "2", accept: ["two", "double"] },
              { value: "6", accept: ["six"] }
            ],
            hint: "Centre to edge, then edge to centre on the other side — two radius hops make one diameter."
          },
          {
            id: "math-u7-c2-a3",
            type: "match",
            modality: "visual",
            title: "Circle Parts Treasure Match",
            instructions: "Match each circle word to what it means. Picture a round dragon-egg nest 🪺!",
            pairs: [
              ["Radius", "Centre to the edge"],
              ["Diameter", "All the way across, through the centre"],
              ["Circumference", "The distance wrapped around the outside"],
              ["Pi (π)", "About 3.14 — circumference ÷ diameter, always!"],
              ["Centre", "The exact middle point"]
            ]
          },
          {
            id: "math-u7-c2-a4",
            type: "story",
            modality: "story",
            title: "The Ribbon Around the Nest",
            pages: [
              {
                text: "Quest day! Mira had to wrap a golden ribbon around a round dragon nest exactly once — no extra, no gap. The nest was 2 metres across (that is the diameter). \"How much ribbon?\" she wondered. Nori purred: \"There is an ancient circle secret. The wrap-around distance is always a little more than 3 times the across distance. Wizards call that number pi — about 3.14.\""
              },
              {
                text: "Mira tried it: circumference = pi × diameter. So pi × 2 metres ≈ 3.14 × 2 = 6.28 metres of ribbon. She measured it out, wrapped the nest... and it fit perfectly! The eggs glowed in approval. 🥚✨",
                question: {
                  question: "A different nest is 1 metre across. About how much ribbon wraps around it once?",
                  options: ["About 2 metres", "About 3.14 metres", "About 10 metres"],
                  answer: 1,
                  explain: "Circumference = pi × diameter = 3.14 × 1 = about 3.14 metres. The wrap-around is always about 3.14 times the across!"
                }
              },
              {
                text: "Back at the guild, Mira wrote the secret in her quest journal: \"Every circle in the world, big or small, hides the same magic number. Wrap-around divided by across is ALWAYS pi.\" The Guildmaster stamped her journal with a golden circle. Quest complete!",
                question: {
                  question: "What is the special number you get when you divide ANY circle's circumference by its diameter?",
                  options: ["2", "Pi, about 3.14", "10"],
                  answer: 1,
                  explain: "That is the magic of pi — it works for every single circle, from a coin to a dragon arena!"
                }
              }
            ]
          }
        ]
      },
      {
        id: "math-u7-c3",
        title: "Area of a Circle (Intro)",
        activities: [
          {
            id: "math-u7-c3-a1",
            type: "chant",
            modality: "audio",
            title: "Pi r Squared Chant",
            bpm: 90,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Area is the space inside, you see,",
              "Pi times r times r is the key!",
              "Radius squared, then pi takes flight,",
              "The whole circle filled with light!"
            ],
            checkQuestion: {
              question: "How do you find the AREA of a circle?",
              options: ["pi × radius × radius", "pi × diameter", "radius + radius"],
              answer: 0
            }
          },
          {
            id: "math-u7-c3-a2",
            type: "mc",
            modality: "verbal",
            title: "The Moonlight Stage",
            question: "Stellar Nine's round stage has a radius of 2 metres. Step 1: radius × radius = 2 × 2 = 4. Step 2: multiply by pi (about 3). About how big is the stage area?",
            options: ["About 6 square metres", "About 12 square metres", "About 4 square metres", "About 20 square metres"],
            answer: 1,
            explain: "Area = pi × r × r ≈ 3 × 4 = about 12 square metres. (Using pi ≈ 3 keeps the numbers friendly. The exact answer with 3.14 is a bit more: 12.56.)"
          },
          {
            id: "math-u7-c3-a3",
            type: "story",
            modality: "story",
            title: "Circumference or Area?",
            pages: [
              {
                text: "Two quests, one round potion garden. Quest A: build a fence AROUND the garden. Quest B: cover the INSIDE with moon-moss. Mira scratched her head. \"Both are about circles... but they are not the same measurement!\" Nori nodded: \"The fence is the circumference — the wrap-around line. The moss is the area — all the space inside.\""
              },
              {
                text: "\"Here is the trick to remember,\" said Nori. \"Circumference is a LINE, so you measure it in metres. Area FILLS space, so you measure it in SQUARE metres — like counting little square moss tiles.\" 🟩🟩🟩",
                question: {
                  question: "You want to know how much moss covers the inside of the round garden. Which one do you need?",
                  options: ["Circumference (pi × d)", "Area (pi × r × r)", "The radius only"],
                  answer: 1,
                  explain: "Inside space = area. Use pi × r × r. The fence around the outside would be circumference."
                }
              },
              {
                text: "The garden's radius was 3 metres. Mira worked one step at a time: 3 × 3 = 9. Then 9 × pi ≈ 9 × 3 = about 27 square metres of moss. She ordered the moss, planted it, and the garden glowed green under the moon. Two quests, two formulas, zero mix-ups.",
                question: {
                  question: "For a circle with radius 3, what is the FIRST step of finding the area?",
                  options: ["3 × 3 = 9", "3 × 2 = 6", "3 + 3.14"],
                  answer: 0,
                  explain: "Step 1 is always radius × radius. THEN multiply by pi. One step at a time!"
                }
              }
            ]
          },
          {
            id: "math-u7-c3-a4",
            type: "dictation",
            modality: "writing",
            title: "Why Square Metres?",
            prompt: "Explain WHY area is measured in SQUARE units but circumference is just in plain units like metres. Say your answer out loud or type it.",
            expectedKeywords: ["inside", "space", "around", "line"],
            minWords: 10,
            modelAnswer: "Circumference is a line that goes around the circle, so you measure its length in metres. Area is all the space inside, like covering it with little squares, so you count square units."
          }
        ]
      },
      {
        id: "math-u7-c4",
        title: "The Cartesian Plane: Treasure-Map Coordinates",
        activities: [
          {
            id: "math-u7-c4-a1",
            type: "chant",
            modality: "audio",
            title: "Over Then Up Chant",
            bpm: 98,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Over first, then up the line,",
              "X then Y, the treasure is mine!",
              "Right is plus and left is minus,",
              "Up is plus, the map will guide us!"
            ],
            checkQuestion: {
              question: "For the point (3, 5), which number do you move FIRST?",
              options: ["3, going across (over)", "5, going up", "Either one"],
              answer: 0
            }
          },
          {
            id: "math-u7-c4-a2",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Four Quadrants of the Treasure Map",
            instructions: "The map has 4 zones (quadrants). Check the SIGNS one at a time: is x plus or minus? Is y plus or minus? Then drop each treasure into its zone.",
            items: [
              { id: "i1", label: "Gold at (3, 4)" },
              { id: "i2", label: "Gem at (−3, 4)" },
              { id: "i3", label: "Crown at (−3, −4)" },
              { id: "i4", label: "Pearl at (3, −4)" }
            ],
            targets: [
              { id: "t1", label: "Quadrant 1: right and up (+, +)", accepts: ["i1"] },
              { id: "t2", label: "Quadrant 2: left and up (−, +)", accepts: ["i2"] },
              { id: "t3", label: "Quadrant 3: left and down (−, −)", accepts: ["i3"] },
              { id: "t4", label: "Quadrant 4: right and down (+, −)", accepts: ["i4"] }
            ]
          },
          {
            id: "math-u7-c4-a3",
            type: "match",
            modality: "visual",
            title: "Map Legend Match",
            instructions: "Match each map word to what it means on the treasure grid!",
            pairs: [
              ["x-axis", "The line going left and right ↔"],
              ["y-axis", "The line going up and down ↕"],
              ["Origin (0, 0)", "Home base, where the two lines cross"],
              ["(2, 7)", "Over 2, then up 7"],
              ["(−4, 0)", "4 steps left, right ON the x-axis"]
            ]
          },
          {
            id: "math-u7-c4-a4",
            type: "fill",
            modality: "verbal",
            title: "Read the Coordinates",
            sentence: "To reach the dragon's treasure at (4, 2): start at the origin, go over (right) ___ steps, then go up ___ steps. X always comes ___ in the pair.",
            answers: [
              { value: "4", accept: ["four"] },
              { value: "2", accept: ["two"] },
              { value: "first", accept: ["1st", "before y"] }
            ],
            hint: "The chant says it: over FIRST, then up. (x, y) — x is the over number."
          }
        ]
      }
    ]
  },
  {
    id: "math-u8",
    subject: "math",
    title: "Data Dungeon",
    emoji: "🎲",
    gradeLevel: 7,
    order: 8,
    description: "Brave the dungeon of data: tame the mean, spot sneaky outliers, read pie-slice maps, and predict your chances!",
    albertaOutcome: "Alberta Grade 7 Statistics and Probability strands: mean, median, mode, outliers, circle graphs, and probability as fractions and percents.",
    concepts: [
      {
        id: "math-u8-c1",
        title: "Mean, Median, Mode",
        activities: [
          {
            id: "math-u8-c1-a1",
            type: "chant",
            modality: "audio",
            title: "Three Data Spells Chant",
            bpm: 92,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Mean is the average, share it fair,",
              "Median is the middle sitting there,",
              "Mode shows up the most, you will see,",
              "Three data spells for you and me!"
            ],
            checkQuestion: {
              question: "Which one is the number that shows up the MOST?",
              options: ["Mean", "Median", "Mode"],
              answer: 2
            }
          },
          {
            id: "math-u8-c1-a2",
            type: "mc",
            modality: "verbal",
            title: "Share the Treats Fairly",
            question: "Three cats collected treats: 2, 3, and 7. 🐱🐱🐱 To find the MEAN, share them out fairly. Step 1: add them all: 2 + 3 + 7 = 12. Step 2: split 12 between 3 cats. What is the mean?",
            options: ["3", "4", "6", "12"],
            answer: 1,
            explain: "12 ÷ 3 = 4. If every cat got the same amount, each would get 4 treats. The mean is the fair share!"
          },
          {
            id: "math-u8-c1-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Dungeon Door Codes",
            instructions: "The dungeon doors open with data spells! The dragons scored: 2, 3, 3, 4, 8. Work out each spell one step at a time, then place it on the right door.",
            items: [
              { id: "i1", label: "MODE of 2, 3, 3, 4, 8 (shows up most)" },
              { id: "i2", label: "MEDIAN of 2, 3, 3, 4, 8 (middle one in order)" },
              { id: "i3", label: "MEAN of 2, 3, 3, 4, 8 (add all = 20, split into 5)" }
            ],
            targets: [
              { id: "t1", label: "Door 3 🚪", accepts: ["i1", "i2"] },
              { id: "t2", label: "Door 4 🚪", accepts: ["i3"] }
            ]
          },
          {
            id: "math-u8-c1-a4",
            type: "match",
            modality: "visual",
            title: "Data Spell Dictionary",
            instructions: "Match each data spell to how you cast it!",
            pairs: [
              ["Mean", "Add them all, then divide by how many"],
              ["Median", "Line them up in order, pick the middle"],
              ["Mode", "The one that appears most often"],
              ["Mode of 5, 5, 5, 9", "5"],
              ["Median of 1, 6, 9", "6"]
            ]
          }
        ]
      },
      {
        id: "math-u8-c2",
        title: "Outliers: The Number That Drags the Mean",
        activities: [
          {
            id: "math-u8-c2-a1",
            type: "chant",
            modality: "audio",
            title: "Outlier Alert Chant",
            bpm: 88,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "An outlier sits far away,",
              "It drags the mean and makes it sway!",
              "Median holds steady, calm and true,",
              "When wild numbers crash on through!"
            ],
            checkQuestion: {
              question: "What does an outlier do to the mean?",
              options: ["Drags it toward the outlier", "Nothing at all", "Makes it disappear"],
              answer: 0
            }
          },
          {
            id: "math-u8-c2-a2",
            type: "story",
            modality: "story",
            title: "The Giant Dragon's Score",
            pages: [
              {
                text: "Five hatchlings ran the dungeon obstacle course. Their times in minutes: 4, 5, 5, 6 — and then Gorm, a GIANT ancient dragon who got lost, lumbered through in 30 minutes. The scoreboard calculated the mean: 4 + 5 + 5 + 6 + 30 = 50, and 50 ÷ 5 = 10 minutes. \"TEN?!\" squeaked the hatchlings. \"None of us took anywhere near 10 minutes!\""
              },
              {
                text: "Mira studied the board. \"Gorm's 30 is an OUTLIER — a number sitting far away from the others. It dragged the mean way up, like one heavy dragon tipping a seesaw.\" 🐉⬆️",
                question: {
                  question: "Why does the mean of 10 feel wrong for the hatchlings?",
                  options: ["The math was done incorrectly", "One far-away number (30) dragged the mean up", "Means are always wrong"],
                  answer: 1,
                  explain: "The adding and dividing were correct, but the outlier 30 pulled the mean far above the typical hatchling time of about 5."
                }
              },
              {
                text: "\"When there is an outlier,\" said Mira, \"the MEDIAN tells a fairer story.\" She lined the times up: 4, 5, 5, 6, 30. The middle one was 5. \"A typical hatchling took about 5 minutes!\" The scoreboard updated, the hatchlings cheered, and Gorm got a participation ribbon. 🎀",
                question: {
                  question: "With the outlier in the list, which number described a TYPICAL hatchling better?",
                  options: ["The mean (10)", "The median (5)", "The outlier (30)"],
                  answer: 1,
                  explain: "The median ignores how extreme the far-away number is — it just finds the middle. That is why it holds steady when outliers crash through."
                }
              }
            ]
          },
          {
            id: "math-u8-c2-a3",
            type: "mc",
            modality: "verbal",
            title: "Spot the Outlier",
            question: "The potion club's quiz scores were: 7, 8, 8, 9, and 1. Which score is the outlier — the one sitting far away from the rest?",
            options: ["7", "8", "9", "1"],
            answer: 3,
            explain: "Most scores huddle together around 7 to 9, but 1 sits way off on its own. That far-away one is the outlier, and it would drag the mean DOWN."
          },
          {
            id: "math-u8-c2-a4",
            type: "dictation",
            modality: "writing",
            title: "Defend the Median",
            prompt: "Your friend got times of 5, 5, 6, and one wild 20. Explain WHY the median describes a typical time better than the mean here. Say your answer out loud or type it.",
            expectedKeywords: ["outlier", "drags", "middle", "mean"],
            minWords: 10,
            modelAnswer: "The 20 is an outlier that drags the mean up high, so the mean does not look like the usual times. The median just takes the middle number, so the outlier cannot drag it, and it stays close to the typical time."
          }
        ]
      },
      {
        id: "math-u8-c3",
        title: "Circle Graphs: Reading the Pie",
        activities: [
          {
            id: "math-u8-c3-a1",
            type: "chant",
            modality: "audio",
            title: "Whole Pie Chant",
            bpm: 94,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "The whole pie is one hundred percent,",
              "Each slice shows where the pieces went!",
              "Half the pie is fifty, that is the way,",
              "Add the slices up, hundred every day!"
            ],
            checkQuestion: {
              question: "All the slices of a circle graph add up to...",
              options: ["100%", "50%", "Whatever you like"],
              answer: 0
            }
          },
          {
            id: "math-u8-c3-a2",
            type: "match",
            modality: "visual",
            title: "Slice Size Match",
            instructions: "Match each slice description to its percent! Picture a round pie 🥧 cut into slices.",
            pairs: [
              ["Half the pie", "50%"],
              ["A quarter of the pie", "25%"],
              ["Three quarters of the pie", "75%"],
              ["The whole pie", "100%"],
              ["A tiny sliver, one tenth", "10%"]
            ]
          },
          {
            id: "math-u8-c3-a3",
            type: "fill",
            modality: "verbal",
            title: "The Academy Pet Pie",
            sentence: "The academy made a circle graph of pets: cats 50%, dragons 25%, and owls take the rest. Since the whole pie is 100%, owls must be ___%. The biggest slice belongs to the ___.",
            answers: [
              { value: "25", accept: ["twenty-five", "twenty five", "25%"] },
              { value: "cats", accept: ["cat", "the cats"] }
            ],
            hint: "Add the slices you know: 50 + 25 = 75. How much more reaches 100? And the biggest percent = the biggest slice."
          },
          {
            id: "math-u8-c3-a4",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Build the Concert Snack Graph",
            instructions: "At the Stellar Nine concert, fans voted for snacks. Place each snack on the right slice of the circle graph. Biggest percent = biggest slice!",
            items: [
              { id: "i1", label: "Popcorn: 50% of votes 🍿" },
              { id: "i2", label: "Fruit stars: 25% of votes ⭐" },
              { id: "i3", label: "Moon cookies: 15% of votes 🍪" },
              { id: "i4", label: "Dragon-fire chips: 10% of votes 🌶️" }
            ],
            targets: [
              { id: "t1", label: "Half-the-pie slice", accepts: ["i1"] },
              { id: "t2", label: "Quarter-of-the-pie slice", accepts: ["i2"] },
              { id: "t3", label: "Small slice (15%)", accepts: ["i3"] },
              { id: "t4", label: "Tiniest slice (10%)", accepts: ["i4"] }
            ]
          }
        ]
      },
      {
        id: "math-u8-c4",
        title: "Probability: What Are the Chances?",
        activities: [
          {
            id: "math-u8-c4-a1",
            type: "chant",
            modality: "audio",
            title: "Chance Chant",
            bpm: 96,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Wins on top, all choices below,",
              "That is the chance, now off you go!",
              "One gold crystal out of four,",
              "One fourth chance, then try once more!"
            ],
            checkQuestion: {
              question: "A bag holds 4 crystals and 1 is gold. What is the chance of drawing the gold one?",
              options: ["1/4", "4/1", "1/2"],
              answer: 0
            }
          },
          {
            id: "math-u8-c4-a2",
            type: "story",
            modality: "story",
            title: "The Crystal Draw",
            pages: [
              {
                text: "The final dungeon chamber held a velvet bag. Inside: 3 gold crystals ✨ and 1 grey stone 🪨 — 4 things in all. \"Draw one without looking,\" boomed the guardian. \"Gold opens the door. Tell me your chances first, and the door respects you.\" Mira thought: chance = the ways to WIN out of ALL the ways it could go."
              },
              {
                text: "\"Three golds out of four things total,\" Mira said. \"My chance is 3 out of 4 — that is 3/4, or 75%. The odds are with me!\"",
                question: {
                  question: "How did Mira get 3/4?",
                  options: ["3 ways to win, 4 things total", "3 crystals plus 4 stones", "She guessed"],
                  answer: 0,
                  explain: "Probability = ways to win ÷ all the things in the bag. 3 golds out of 4 total = 3/4 = 75%."
                }
              },
              {
                text: "She reached in... gold! The door rumbled open. But the guardian chuckled: \"Remember, demigod — 3/4 means LIKELY, not CERTAIN. One time in four, the grey stone wins.\" Mira nodded. Probability tells you what is likely, never a promise.",
                question: {
                  question: "What would a chance of 4/4 (100%) mean?",
                  options: ["It will certainly happen", "It will never happen", "It is a half chance"],
                  answer: 0,
                  explain: "If ALL 4 things in the bag were gold, drawing gold would be certain — 4/4 = 100%. And 0/4 = 0% would mean impossible."
                }
              }
            ]
          },
          {
            id: "math-u8-c4-a3",
            type: "mc",
            modality: "verbal",
            title: "The Photocard Pull",
            question: "A Stellar Nine photocard pack holds 10 cards: 5 are member cards and 5 are sparkly group cards ✨. What is the chance of pulling a sparkly group card?",
            options: ["5/10, which is 1/2 or 50%", "1/10, which is 10%", "10/5", "100%"],
            answer: 0,
            explain: "5 sparkly cards out of 10 total = 5/10. That simplifies to 1/2, which is 50% — a fair coin-flip chance!"
          },
          {
            id: "math-u8-c4-a4",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "The Chance Ladder",
            instructions: "Climb the chance ladder! Place each event on the right rung, from impossible at the bottom to certain at the top. Check one event at a time.",
            items: [
              { id: "i1", label: "Drawing a gold crystal from a bag of ALL gold crystals" },
              { id: "i2", label: "Drawing a gold crystal from a bag with NO gold crystals" },
              { id: "i3", label: "Drawing gold when 2 of the 4 crystals are gold" },
              { id: "i4", label: "Drawing gold when 3 of the 4 crystals are gold" }
            ],
            targets: [
              { id: "t1", label: "Impossible: 0%", accepts: ["i2"] },
              { id: "t2", label: "Even chance: 50%", accepts: ["i3"] },
              { id: "t3", label: "Likely: 75%", accepts: ["i4"] },
              { id: "t4", label: "Certain: 100%", accepts: ["i1"] }
            ]
          },
          {
            id: "math-u8-c4-a5",
            type: "fill",
            modality: "verbal",
            title: "Chance as Fraction and Percent",
            sentence: "A chest holds 4 crystals: 1 gold and 3 silver. The chance of drawing gold is 1 out of ___, which as a percent is ___%.",
            answers: [
              { value: "4", accept: ["four"] },
              { value: "25", accept: ["twenty-five", "twenty five", "25%"] }
            ],
            hint: "1/4 is the shapeshifter twin of 25% — remember the triple from Ratio Realm!"
          }
        ]
      }
    ]
  }
];
