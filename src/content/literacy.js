// Crystal Quest Academy - literacy content (units lit-u1 through lit-u6)
export default [
  // UNIT 1: WORD WIZARDRY — morphology magic
  {
    id: "lit-u1",
    subject: "literacy",
    title: "Word Wizardry",
    emoji: "🪄",
    gradeLevel: 5,
    order: 1,
    description: "Learn the secret spell parts hiding inside big words so no word can ever scare you.",
    albertaOutcome: "Grade 5 ELA: word structure — syllables, prefixes, suffixes, and root words as decoding strategies.",
    concepts: [
      {
        id: "lit-u1-c1",
        title: "Syllable Slicing: Chunking Big Words",
        activities: [
          {
            id: "lit-u1-c1-a1",
            type: "chant",
            modality: "audio",
            title: "The Word-Slicer Chant",
            bpm: 96,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Clap the word and break it down,",
              "every chunk wears a vowel crown!",
              "Big long words are dragons too —",
              "slice them small and read them through!"
            ],
            checkQuestion: {
              question: "How many syllables (chunks) are in the word DRAGON?",
              options: ["1", "2", "3"],
              answer: 1
            }
          },
          {
            id: "lit-u1-c1-a2",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Sort Words by Syllable Count",
            instructions: "Clap each word, then drop it into the right syllable cauldron!",
            items: [
              { id: "i1", label: "cat" },
              { id: "i2", label: "spark" },
              { id: "i3", label: "kitten" },
              { id: "i4", label: "potion" },
              { id: "i5", label: "magical" },
              { id: "i6", label: "dragonfly" }
            ],
            targets: [
              { id: "t1", label: "1 syllable", accepts: ["i1", "i2"] },
              { id: "t2", label: "2 syllables", accepts: ["i3", "i4"] },
              { id: "t3", label: "3 syllables", accepts: ["i5", "i6"] }
            ]
          },
          {
            id: "lit-u1-c1-a3",
            type: "mc",
            modality: "verbal",
            title: "Slice the Big Word",
            question: "A wizard wants to read the word FANTASTIC. Which way slices it into syllables correctly?",
            options: ["fan-tas-tic", "fa-ntas-tic", "fant-asti-c", "f-antast-ic"],
            answer: 0,
            explain: "Every syllable needs a vowel sound, and FAN-TAS-TIC gives each chunk one vowel. Slice it, say it, win it!"
          },
          {
            id: "lit-u1-c1-a4",
            type: "match",
            modality: "visual",
            title: "Match the Word to Its Slices",
            instructions: "Match each whole word to its sliced-up spell form!",
            pairs: [
              ["wizard", "wiz-ard"],
              ["dragon", "drag-on"],
              ["music", "mu-sic"],
              ["important", "im-por-tant"],
              ["celebrate", "cel-e-brate"]
            ]
          },
          {
            id: "lit-u1-c1-a5",
            type: "fill",
            modality: "verbal",
            title: "The Vowel Crown Rule",
            sentence: "Every syllable has at least one ___ sound — that is its crown.",
            answers: [{ value: "vowel", accept: ["vowle", "vowell"] }],
            hint: "A, E, I, O, U — the royal letters of every word!"
          }
        ]
      },
      {
        id: "lit-u1-c2",
        title: "Prefix Power: un-, re-, pre-, dis-, mis-",
        activities: [
          {
            id: "lit-u1-c2-a1",
            type: "chant",
            modality: "audio",
            title: "The Prefix Power Chant",
            bpm: 100,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "UN means not, like unlock the door,",
              "RE means again, do it once more!",
              "PRE means before, DIS flips the start,",
              "MIS means wrong — know them by heart!"
            ],
            checkQuestion: {
              question: "What does the prefix RE- mean?",
              options: ["not", "again", "before"],
              answer: 1
            }
          },
          {
            id: "lit-u1-c2-a2",
            type: "match",
            modality: "visual",
            title: "Prefix Spellbook Match",
            instructions: "Match each prefix to its magic meaning!",
            pairs: [
              ["un-", "not"],
              ["re-", "again"],
              ["pre-", "before"],
              ["dis-", "opposite of"],
              ["mis-", "wrongly"]
            ]
          },
          {
            id: "lit-u1-c2-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Sort the Prefix Potions",
            instructions: "Each word starts with a prefix. Drop it on the meaning its prefix gives!",
            items: [
              { id: "i1", label: "redo" },
              { id: "i2", label: "unlucky" },
              { id: "i3", label: "preview" },
              { id: "i4", label: "misspell" },
              { id: "i5", label: "disappear" }
            ],
            targets: [
              { id: "t1", label: "again", accepts: ["i1"] },
              { id: "t2", label: "not", accepts: ["i2"] },
              { id: "t3", label: "before", accepts: ["i3"] },
              { id: "t4", label: "wrongly", accepts: ["i4"] },
              { id: "t5", label: "opposite of", accepts: ["i5"] }
            ]
          },
          {
            id: "lit-u1-c2-a4",
            type: "fill",
            modality: "verbal",
            title: "Finish the Spell Word",
            sentence: "Mira read the scroll wrong, so she had to ___read it the right way.",
            answers: [{ value: "re", accept: ["re-"] }],
            hint: "Which prefix means AGAIN?"
          },
          {
            id: "lit-u1-c2-a5",
            type: "mc",
            modality: "verbal",
            title: "The Failed Potion",
            question: "Niko's potion did NOT work at all. Which word fits? The potion was ___.",
            options: ["unsuccessful", "resuccessful", "presuccessful", "missuccessful"],
            answer: 0,
            explain: "UN- means NOT, so unsuccessful means not successful. The prefix tells you the potion flopped!"
          }
        ]
      },
      {
        id: "lit-u1-c3",
        title: "Suffix Sorcery: -ful, -less, -tion, -ly, -able",
        activities: [
          {
            id: "lit-u1-c3-a1",
            type: "chant",
            modality: "audio",
            title: "The Suffix Sorcery Chant",
            bpm: 98,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "FUL means full of, LESS means without,",
              "TION turns doing into a thing — shout it out!",
              "LY tells how, like quickly or slow,",
              "ABLE means you CAN — now off you go!"
            ],
            checkQuestion: {
              question: "What does the suffix -LESS mean?",
              options: ["full of", "without", "able to"],
              answer: 1
            }
          },
          {
            id: "lit-u1-c3-a2",
            type: "match",
            modality: "visual",
            title: "Suffix Spellbook Match",
            instructions: "Match each suffix ending to its magic meaning!",
            pairs: [
              ["-ful", "full of"],
              ["-less", "without"],
              ["-tion", "an action turned into a thing"],
              ["-ly", "tells how something is done"],
              ["-able", "can be done"]
            ]
          },
          {
            id: "lit-u1-c3-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Sort the Suffix Charms",
            instructions: "Drop each word on the meaning its ending gives it!",
            items: [
              { id: "i1", label: "hopeful" },
              { id: "i2", label: "fearless" },
              { id: "i3", label: "celebration" },
              { id: "i4", label: "bravely" },
              { id: "i5", label: "huggable" }
            ],
            targets: [
              { id: "t1", label: "full of hope", accepts: ["i1"] },
              { id: "t2", label: "without fear", accepts: ["i2"] },
              { id: "t3", label: "the act of celebrating", accepts: ["i3"] },
              { id: "t4", label: "in a brave way", accepts: ["i4"] },
              { id: "t5", label: "can be hugged", accepts: ["i5"] }
            ]
          },
          {
            id: "lit-u1-c3-a4",
            type: "mc",
            modality: "verbal",
            title: "Name That Dragon",
            question: "A dragon who has NO fear at all is...",
            options: ["fearful", "fearless", "fearly", "fearable"],
            answer: 1,
            explain: "-LESS means WITHOUT. Fearless = without fear. That dragon flies straight into thunderstorms!"
          },
          {
            id: "lit-u1-c3-a5",
            type: "dictation",
            modality: "writing",
            title: "Explain the Suffix Magic",
            prompt: "Explain WHY the word FEARLESS means a dragon without fear. Use the suffix in your answer. Say it out loud or type it.",
            expectedKeywords: ["less", "without", "fear"],
            minWords: 8,
            modelAnswer: "The suffix -less means without, so when you add it to fear you get fearless, which means without any fear."
          }
        ]
      },
      {
        id: "lit-u1-c4",
        title: "Root Word Families: port, struct, spect, dict",
        activities: [
          {
            id: "lit-u1-c4-a1",
            type: "chant",
            modality: "audio",
            title: "The Root Ingredient Chant",
            bpm: 95,
            intro: "Roots are spell ingredients! Chant along — lines repeat twice.",
            lines: [
              "PORT means carry, like transport your gear,",
              "STRUCT means build, like a fortress right here!",
              "SPECT means look, like inspect a clue,",
              "DICT means say — predict what's true!"
            ],
            checkQuestion: {
              question: "What does the root SPECT mean?",
              options: ["carry", "look", "build"],
              answer: 1
            }
          },
          {
            id: "lit-u1-c4-a2",
            type: "match",
            modality: "visual",
            title: "Root Ingredient Match",
            instructions: "Match each root ingredient to its meaning!",
            pairs: [
              ["port", "carry"],
              ["struct", "build"],
              ["spect", "look"],
              ["dict", "say or tell"]
            ]
          },
          {
            id: "lit-u1-c4-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Sort the Word Families",
            instructions: "Each word grew from a root ingredient. Drop it into its family pot!",
            items: [
              { id: "i1", label: "transport" },
              { id: "i2", label: "import" },
              { id: "i3", label: "structure" },
              { id: "i4", label: "instruct" },
              { id: "i5", label: "inspector" },
              { id: "i6", label: "predict" }
            ],
            targets: [
              { id: "t1", label: "PORT (carry)", accepts: ["i1", "i2"] },
              { id: "t2", label: "STRUCT (build)", accepts: ["i3", "i4"] },
              { id: "t3", label: "SPECT (look)", accepts: ["i5"] },
              { id: "t4", label: "DICT (say)", accepts: ["i6"] }
            ]
          },
          {
            id: "lit-u1-c4-a4",
            type: "story",
            modality: "story",
            title: "Professor Bramble's Ingredient Cupboard",
            pages: [
              {
                text: "At Crystal Quest Academy, Professor Bramble kept word roots in glass jars, like spell ingredients. \"Mix a root with a prefix,\" she purred (she was, of course, a cat), \"and you can build almost any word in the language.\""
              },
              {
                text: "She tapped the jar marked PORT. \"This root means CARRY. Add TRANS, which means across, and you get transport — to carry across.\" Mira's eyes went wide. Words were not random at all. They were recipes.",
                question: {
                  question: "The spell word TELEPORT has the root PORT in it. What does the spell probably do?",
                  options: ["It carries you somewhere", "It makes you invisible", "It builds a wall"],
                  answer: 0,
                  explain: "PORT means carry — so teleport carries you from one place to another. Roots are clues!"
                }
              },
              {
                text: "Next, Professor Bramble lifted the jar labelled DICT. \"This one means SAY. A dictionary is a book that says what words mean. And when you predict, you say what will happen before it does.\"",
                question: {
                  question: "Using the root DICT, what does PREDICT mean?",
                  options: ["to build before", "to say before it happens", "to carry backwards"],
                  answer: 1,
                  explain: "PRE means before and DICT means say — so predict means to say something before it happens. Recipe complete!"
                }
              }
            ]
          },
          {
            id: "lit-u1-c4-a5",
            type: "fill",
            modality: "verbal",
            title: "Decode the Inspector",
            sentence: "An in-SPECT-or is someone whose job is to ___ at clues very carefully.",
            answers: [{ value: "look", accept: ["looks", "looking"] }],
            hint: "Remember the chant: SPECT means..."
          }
        ]
      }
    ]
  },

  // UNIT 2: SPELLING SPELLS — patterns, not memorization
  {
    id: "lit-u2",
    subject: "literacy",
    title: "Spelling Spells",
    emoji: "🔮",
    gradeLevel: 5,
    order: 2,
    description: "Crack the secret patterns behind tricky spelling so your spells come out right every time.",
    albertaOutcome: "Grade 5 ELA: spelling conventions and patterns — vowel sounds, doubling rule, plural rules.",
    concepts: [
      {
        id: "lit-u2-c1",
        title: "Magic E and Long Vowels",
        activities: [
          {
            id: "lit-u2-c1-a1",
            type: "chant",
            modality: "audio",
            title: "The Magic E Chant",
            bpm: 92,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Magic E is silent, sneaky as a cat,",
              "it makes the vowel say its NAME — just like that!",
              "Hop becomes hope, kit becomes kite,",
              "Magic E's enchantment makes the long vowel bright!"
            ],
            checkQuestion: {
              question: "What does Magic E make the vowel do?",
              options: ["disappear", "say its name", "get louder"],
              answer: 1
            }
          },
          {
            id: "lit-u2-c1-a2",
            type: "match",
            modality: "visual",
            title: "Before and After the Enchantment",
            instructions: "Match each short-vowel word to its Magic E twin!",
            pairs: [
              ["cap", "cape"],
              ["kit", "kite"],
              ["cub", "cube"],
              ["not", "note"],
              ["tap", "tape"]
            ]
          },
          {
            id: "lit-u2-c1-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Short Vowel or Magic E?",
            instructions: "Listen to the vowel sound in your head, then drop each word in the right cauldron!",
            items: [
              { id: "i1", label: "cap" },
              { id: "i2", label: "cape" },
              { id: "i3", label: "kit" },
              { id: "i4", label: "kite" },
              { id: "i5", label: "cub" },
              { id: "i6", label: "cube" }
            ],
            targets: [
              { id: "t1", label: "Short vowel (no Magic E)", accepts: ["i1", "i3", "i5"] },
              { id: "t2", label: "Long vowel (Magic E!)", accepts: ["i2", "i4", "i6"] }
            ]
          },
          {
            id: "lit-u2-c1-a4",
            type: "fill",
            modality: "verbal",
            title: "Cast the Magic E",
            sentence: "Mira made a wish on the crystal. She had ___ that her spell would work. (hop + Magic E)",
            answers: [{ value: "hope", accept: [] }],
            hint: "Add Magic E to HOP and the O says its name: hooooh!"
          },
          {
            id: "lit-u2-c1-a5",
            type: "mc",
            modality: "verbal",
            title: "Find the Long Vowel",
            question: "Which of these words has a LONG vowel sound, thanks to Magic E?",
            options: ["cut", "cute", "cup", "cuff"],
            answer: 1,
            explain: "CUTE ends in Magic E, so the U says its own name — cuuute, like a kitten in a wizard hat."
          }
        ]
      },
      {
        id: "lit-u2-c2",
        title: "The Doubling Rule (hop → hopping)",
        activities: [
          {
            id: "lit-u2-c2-a1",
            type: "chant",
            modality: "audio",
            title: "The Doubling Drumbeat",
            bpm: 104,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "One short vowel, one consonant at the end?",
              "DOUBLE that letter before you send!",
              "Hop, hop, hopping — two P's in the spell,",
              "Run, run, running — double N as well!"
            ],
            checkQuestion: {
              question: "Hop + ing = ?",
              options: ["hoping", "hopping", "hopeing"],
              answer: 1
            }
          },
          {
            id: "lit-u2-c2-a2",
            type: "fill",
            modality: "verbal",
            title: "Double Up the Spell",
            sentence: "Mira's bunny familiar kept ___ over the cauldron. (hop + ing)",
            answers: [{ value: "hopping", accept: [] }],
            hint: "Hop has one short vowel and one consonant at the end — what does the chant say to do?"
          },
          {
            id: "lit-u2-c2-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Double or No Double?",
            instructions: "Sort the -ing words! Did the base word need its last letter doubled?",
            items: [
              { id: "i1", label: "hopping" },
              { id: "i2", label: "running" },
              { id: "i3", label: "swimming" },
              { id: "i4", label: "hoping" },
              { id: "i5", label: "baking" },
              { id: "i6", label: "smiling" }
            ],
            targets: [
              { id: "t1", label: "Doubled the letter", accepts: ["i1", "i2", "i3"] },
              { id: "t2", label: "No double (Magic E word)", accepts: ["i4", "i5", "i6"] }
            ]
          },
          {
            id: "lit-u2-c2-a4",
            type: "mc",
            modality: "verbal",
            title: "Why Two P's?",
            question: "Why does HOPPING have two P's?",
            options: [
              "Because P is a fancy letter",
              "Because HOP has one short vowel and one ending consonant, so we double it",
              "Because long words always double",
              "It's a spelling mistake"
            ],
            answer: 1,
            explain: "The doubling rule protects the short vowel sound. Without the second P you'd get HOPING — a totally different word!"
          },
          {
            id: "lit-u2-c2-a5",
            type: "dictation",
            modality: "writing",
            title: "Defend the Double",
            prompt: "Explain WHY 'hopping' has two P's but 'hoping' has only one. Say it out loud or type it.",
            expectedKeywords: ["short", "vowel", "double"],
            minWords: 10,
            modelAnswer: "Hop has a short vowel and ends in one consonant, so we double the P to keep the short sound. Hope has a Magic E, so hoping keeps one P and a long O."
          }
        ]
      },
      {
        id: "lit-u2-c3",
        title: "I Before E and Friends",
        activities: [
          {
            id: "lit-u2-c3-a1",
            type: "chant",
            modality: "audio",
            title: "The I-Before-E Incantation",
            bpm: 90,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "I before E, like a friend you believe,",
              "except after C, like receive, receive!",
              "And when it says A, like neighbor and weigh,",
              "E goes first — hip hip hooray!"
            ],
            checkQuestion: {
              question: "Which spelling is correct?",
              options: ["beleive", "believe", "believ"],
              answer: 1
            }
          },
          {
            id: "lit-u2-c3-a2",
            type: "match",
            modality: "visual",
            title: "Repair the Broken Words",
            instructions: "A spell split these words in half! Match each beginning to its ending.",
            pairs: [
              ["bel...", "...ieve"],
              ["ch...", "...ief"],
              ["rec...", "...eive"],
              ["c...", "...eiling"],
              ["w...", "...eigh"]
            ]
          },
          {
            id: "lit-u2-c3-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "IE or EI Cauldron Sort",
            instructions: "Drop each word into the cauldron that matches its pattern!",
            items: [
              { id: "i1", label: "believe" },
              { id: "i2", label: "field" },
              { id: "i3", label: "chief" },
              { id: "i4", label: "receive" },
              { id: "i5", label: "ceiling" },
              { id: "i6", label: "weigh" }
            ],
            targets: [
              { id: "t1", label: "I before E", accepts: ["i1", "i2", "i3"] },
              { id: "t2", label: "E before I (after C, or says A)", accepts: ["i4", "i5", "i6"] }
            ]
          },
          {
            id: "lit-u2-c3-a4",
            type: "fill",
            modality: "verbal",
            title: "The Singing Dragon",
            sentence: "Mira could not bel___ve her ears when the dragon started singing K-pop.",
            answers: [{ value: "ie", accept: [] }],
            hint: "No C in front here — so which letter goes first, I or E?"
          },
          {
            id: "lit-u2-c3-a5",
            type: "mc",
            modality: "verbal",
            title: "Catch the Right Spelling",
            question: "The owl delivered a package. Which spelling is right? \"Did you ___ my letter?\"",
            options: ["recieve", "receive", "receeve"],
            answer: 1,
            explain: "There's a C right before it — and the chant says EXCEPT AFTER C, so E goes before I: receive!"
          }
        ]
      },
      {
        id: "lit-u2-c4",
        title: "Plural Patterns: -s, -es, -ies, -ves",
        activities: [
          {
            id: "lit-u2-c4-a1",
            type: "chant",
            modality: "audio",
            title: "The Plural Party Chant",
            bpm: 102,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "S for most, like cats and dreams,",
              "ES when it hisses — boxes and gleams!",
              "Y to I-E-S, like babies and skies,",
              "F turns to V — the wolves arrive!"
            ],
            checkQuestion: {
              question: "What is the plural of WISH?",
              options: ["wishs", "wishes", "wishies"],
              answer: 1
            }
          },
          {
            id: "lit-u2-c4-a2",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Plural Rule Sorting Spell",
            instructions: "Drop each word into the cauldron with the rule it follows to become plural!",
            items: [
              { id: "i1", label: "cat" },
              { id: "i2", label: "dragon" },
              { id: "i3", label: "fox" },
              { id: "i4", label: "wish" },
              { id: "i5", label: "baby" },
              { id: "i6", label: "wolf" }
            ],
            targets: [
              { id: "t1", label: "just add -s", accepts: ["i1", "i2"] },
              { id: "t2", label: "add -es", accepts: ["i3", "i4"] },
              { id: "t3", label: "y becomes -ies", accepts: ["i5"] },
              { id: "t4", label: "f becomes -ves", accepts: ["i6"] }
            ]
          },
          {
            id: "lit-u2-c4-a3",
            type: "match",
            modality: "visual",
            title: "One and Many Match",
            instructions: "Match each word to its plural form!",
            pairs: [
              ["cat", "cats"],
              ["box", "boxes"],
              ["story", "stories"],
              ["wolf", "wolves"],
              ["leaf", "leaves"]
            ]
          },
          {
            id: "lit-u2-c4-a4",
            type: "fill",
            modality: "verbal",
            title: "Skies Over the Academy",
            sentence: "One sky, two ___ — the portal split the heavens in half!",
            answers: [{ value: "skies", accept: [] }],
            hint: "When a word ends in Y after a consonant, the Y transforms: I-E-S!"
          },
          {
            id: "lit-u2-c4-a5",
            type: "mc",
            modality: "verbal",
            title: "Puppy Patrol",
            question: "The academy adopted more than one puppy. What is the plural of PUPPY?",
            options: ["puppys", "puppies", "puppyes", "puppes"],
            answer: 1,
            explain: "PUPPY ends in Y after a consonant, so the Y changes to I-E-S: puppies. The chant strikes again!"
          }
        ]
      }
    ]
  },

  // UNIT 3: READING QUEST — comprehension, slow-down powers
  {
    id: "lit-u3",
    subject: "literacy",
    title: "Reading Quest",
    emoji: "📖",
    gradeLevel: 6,
    order: 3,
    description: "Read like a quest hero — find the big ideas, catch the tiny clues, and uncover hidden meanings.",
    albertaOutcome: "Grade 6 ELA: comprehension — main idea, supporting details, inference, cause/effect, and sequence.",
    concepts: [
      {
        id: "lit-u3-c1",
        title: "Finding the Main Idea",
        activities: [
          {
            id: "lit-u3-c1-a1",
            type: "chant",
            modality: "audio",
            title: "The Big Umbrella Chant",
            bpm: 94,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "The main idea is the big umbrella,",
              "details hide beneath it — go tell a fella!",
              "Ask yourself: what's it MOSTLY about?",
              "Find the big idea and shout it out!"
            ],
            checkQuestion: {
              question: "The main idea of a passage is...",
              options: ["one tiny detail", "what it is mostly about", "the longest sentence"],
              answer: 1
            }
          },
          {
            id: "lit-u3-c1-a2",
            type: "reading",
            modality: "verbal",
            title: "The Dragon Sanctuary",
            passage: [
              "High in the Ember Mountains sits Wyvern Rest, a safe home for rescued dragons. Every dragon there has a story. Some were found hurt, and some were simply lost.",
              "The keepers feed the dragons twice a day. Breakfast is at sunrise and dinner is at sunset. The smallest dragon, Cinder, eats only silver berries, because smoke peppers make her sneeze sparks.",
              "The sanctuary has one main job: help dragons heal, then set them free. Last spring, the keepers released nine healthy dragons back into the wild sky."
            ],
            questions: [
              {
                question: "What is this passage MOSTLY about?",
                options: ["A place that rescues and heals dragons", "How to cook smoke peppers", "Mountain weather"],
                answer: 0,
                explain: "Every paragraph talks about Wyvern Rest helping dragons — that's the big umbrella over all the details."
              },
              {
                question: "What does Cinder eat?",
                options: ["smoke peppers", "silver berries", "mountain fish"],
                answer: 1,
                explain: "Slow-down win! The passage says Cinder eats only silver berries, because smoke peppers make her sneeze sparks.",
                detail: true
              },
              {
                question: "When is breakfast at the sanctuary?",
                options: ["at noon", "at sunset", "at sunrise"],
                answer: 2,
                explain: "Tiny clue alert: breakfast is at sunrise and dinner is at sunset. Easy to mix up if you rush!",
                detail: true
              },
              {
                question: "How many dragons were released last spring?",
                options: ["nine", "twelve", "two"],
                answer: 0,
                explain: "The last paragraph hides the number: nine healthy dragons flew free. Detail detectives catch numbers!",
                detail: true
              }
            ]
          },
          {
            id: "lit-u3-c1-a3",
            type: "mc",
            modality: "verbal",
            title: "Pick the Umbrella",
            question: "Read this: \"Mochi the cat trains every morning. He practices pouncing, balancing, and silent walking. By noon he is the quietest cat at Whisker Academy.\" What is the MAIN idea?",
            options: [
              "Mochi practices balancing",
              "Mochi trains hard to become a skilled, quiet cat",
              "Noon is lunchtime",
              "Cats walk on four legs"
            ],
            answer: 1,
            explain: "Pouncing, balancing, and silent walking are details. The umbrella over all of them: Mochi trains hard at his skills."
          },
          {
            id: "lit-u3-c1-a4",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Umbrella or Raindrop?",
            instructions: "Main ideas are umbrellas. Details are raindrops. Sort these statements about Whisker Academy!",
            items: [
              { id: "i1", label: "Whisker Academy trains cats to be heroes" },
              { id: "i2", label: "Class starts at eight" },
              { id: "i3", label: "Mochi has one white paw" },
              { id: "i4", label: "The library smells like tuna" }
            ],
            targets: [
              { id: "t1", label: "Main idea (umbrella)", accepts: ["i1"] },
              { id: "t2", label: "Detail (raindrop)", accepts: ["i2", "i3", "i4"] }
            ]
          },
          {
            id: "lit-u3-c1-a5",
            type: "dictation",
            modality: "writing",
            title: "Teach the Main-Idea Trick",
            prompt: "Pretend a younger student at the academy asks you: how do I find the main idea of a paragraph? Explain your trick — what question do you ask yourself, and why does it work?",
            expectedKeywords: ["mostly", "about", "details"],
            minWords: 12,
            modelAnswer: "I ask myself what the paragraph is mostly about. The main idea is the big umbrella, and the small details all fit under it, so I check that most sentences point to my answer."
          }
        ]
      },
      {
        id: "lit-u3-c2",
        title: "Detail Detective: Catching Small Clues",
        activities: [
          {
            id: "lit-u3-c2-a1",
            type: "chant",
            modality: "audio",
            title: "The Slow-Down Detective Chant",
            bpm: 88,
            intro: "This one is slower on purpose — detectives never rush! Lines repeat twice.",
            lines: [
              "Slow down, detective, don't race through the page,",
              "tiny clues are hiding like a cat in a cage!",
              "Names and numbers, colors and times —",
              "catch the small stuff, crack the crime!"
            ],
            checkQuestion: {
              question: "What should a detail detective do?",
              options: ["read as fast as possible", "slow down and catch small clues", "skip the boring parts"],
              answer: 1
            }
          },
          {
            id: "lit-u3-c2-a2",
            type: "reading",
            modality: "verbal",
            title: "The Missing Moonstone Collar",
            passage: [
              "Someone had taken Headmistress Plum's moonstone collar from the trophy room at Whisker Academy. Detective Mochi, a gray cat with one white paw, was on the case.",
              "Mochi found three clues. There was a black feather by the window, a muddy paw print far too big for a cat, and a half-eaten sardine on the shelf.",
              "Then Mochi remembered something important. The school's crow, Inkwing, loved shiny things — and the trophy room window had been left open since Tuesday."
            ],
            questions: [
              {
                question: "What color is Mochi's special paw?",
                options: ["black", "white", "gray"],
                answer: 1,
                explain: "Sneaky one! Mochi is a GRAY cat with one WHITE paw. Slowing down catches it.",
                detail: true
              },
              {
                question: "How many clues did Mochi find?",
                options: ["two", "three", "four"],
                answer: 1,
                explain: "Three clues: a feather, a paw print, and a sardine. Counting clues is detective work!",
                detail: true
              },
              {
                question: "Since when had the window been open?",
                options: ["Tuesday", "Friday", "this morning"],
                answer: 0,
                explain: "The very last sentence hides it: the window was open since Tuesday. Endings hide details too!",
                detail: true
              },
              {
                question: "Who PROBABLY took the collar?",
                options: ["Headmistress Plum", "Inkwing the crow", "a dragon"],
                answer: 1,
                explain: "Black feather + loves shiny things + open window = Inkwing! The clues point right at the crow."
              }
            ]
          },
          {
            id: "lit-u3-c2-a3",
            type: "reading",
            modality: "verbal",
            title: "A Trainee's Day at Star Forge",
            passage: [
              "Sora woke at six in the morning for trainee practice at the Star Forge studio. One day, she hoped to debut with the group Stellar Nine.",
              "Her schedule was packed. Dance class ran from seven to nine, vocal lessons went from ten to noon, and after lunch she recorded a demo song called \"Comet Heart.\"",
              "At the end of the day, her coach gave her exactly one note: smile more during the chorus. Sora wrote it in her purple notebook so she would never forget."
            ],
            questions: [
              {
                question: "What time did Sora wake up?",
                options: ["seven", "six", "ten"],
                answer: 1,
                explain: "First sentence, tiny number: six in the morning. Dance class was at seven — don't let it trick you!",
                detail: true
              },
              {
                question: "What was the demo song called?",
                options: ["\"Star Forge\"", "\"Comet Heart\"", "\"Stellar Nine\""],
                answer: 1,
                explain: "The song is \"Comet Heart.\" Star Forge is the studio and Stellar Nine is the group — three shiny names, one right answer!",
                detail: true
              },
              {
                question: "What color was Sora's notebook?",
                options: ["purple", "pink", "silver"],
                answer: 0,
                explain: "Blink and you miss it — her notebook is purple. Detail detectives catch colors!",
                detail: true
              },
              {
                question: "What is Sora's big dream?",
                options: ["to own the studio", "to debut with Stellar Nine", "to teach dance class"],
                answer: 1,
                explain: "The passage says she hopes to debut with Stellar Nine one day — that dream powers her whole packed schedule."
              }
            ]
          },
          {
            id: "lit-u3-c2-a4",
            type: "match",
            modality: "visual",
            title: "Clue Types Match-Up",
            instructions: "Detectives sort clues by type. Match each clue type to an example from the Moonstone case!",
            pairs: [
              ["a NAME clue", "Detective Mochi"],
              ["a NUMBER clue", "three clues"],
              ["a COLOR clue", "a black feather"],
              ["a TIME clue", "open since Tuesday"]
            ]
          },
          {
            id: "lit-u3-c2-a5",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Detective Question Sort",
            instructions: "Every detail answers a detective question. Drop each clue on the question it answers!",
            items: [
              { id: "i1", label: "Detective Mochi" },
              { id: "i2", label: "since Tuesday" },
              { id: "i3", label: "the trophy room" },
              { id: "i4", label: "three clues" }
            ],
            targets: [
              { id: "t1", label: "WHO?", accepts: ["i1"] },
              { id: "t2", label: "WHEN?", accepts: ["i2"] },
              { id: "t3", label: "WHERE?", accepts: ["i3"] },
              { id: "t4", label: "HOW MANY?", accepts: ["i4"] }
            ]
          }
        ]
      },
      {
        id: "lit-u3-c3",
        title: "Making Inferences: Reading Between the Lines",
        activities: [
          {
            id: "lit-u3-c3-a1",
            type: "chant",
            modality: "audio",
            title: "The Inference Incantation",
            bpm: 96,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Clues from the page plus what you know,",
              "mix them together and the answer will show!",
              "The author won't always say it out loud —",
              "read between the lines, make your brain proud!"
            ],
            checkQuestion: {
              question: "An inference is...",
              options: ["a wild guess", "clues plus what you already know", "copying the text word for word"],
              answer: 1
            }
          },
          {
            id: "lit-u3-c3-a2",
            type: "reading",
            modality: "verbal",
            title: "The Quest for the Golden Lyre",
            passage: [
              "Kalli stared at the bronze map in her hands. As a daughter of the storm goddess, she could feel thunder in her fingertips — but maps had never been her strength. She turned it sideways twice and sighed.",
              "Her quest was clear: cross the Whispering Marsh and return the Golden Lyre to the Temple of Echoes before the next full moon. Her best friend Theo packed rope, three honey cakes, and a jar of fireflies for light.",
              "At the edge of the marsh, Kalli froze. The water was perfectly still. Too still. No frogs, no bugs, no ripples at all. She grabbed Theo's arm and whispered, \"Don't take another step.\""
            ],
            questions: [
              {
                question: "Why did Kalli stop Theo at the marsh? (The author never says it straight out!)",
                options: [
                  "She sensed something dangerous was hiding in the still water",
                  "She wanted to eat the honey cakes",
                  "She was tired of walking"
                ],
                answer: 0,
                explain: "Clues: too still, no frogs, no ripples, and she WHISPERED. Add what you know — silence in a swamp means something scared everything away. Inference unlocked!"
              },
              {
                question: "How many honey cakes did Theo pack?",
                options: ["two", "three", "five"],
                answer: 1,
                explain: "Three honey cakes, hiding in the supply list. Detail detectives never skip lists!",
                detail: true
              },
              {
                question: "When must the Golden Lyre be returned?",
                options: ["before sunrise", "before the next full moon", "before winter"],
                answer: 1,
                explain: "The deadline is before the next full moon — quest deadlines are details worth circling.",
                detail: true
              },
              {
                question: "How does Kalli probably FEEL about reading maps?",
                options: ["confident", "frustrated", "thrilled"],
                answer: 1,
                explain: "She turned the map sideways twice and SIGHED. The author shows her frustration instead of saying it — that's between the lines."
              }
            ]
          },
          {
            id: "lit-u3-c3-a3",
            type: "story",
            modality: "story",
            title: "The Empty Cushion",
            pages: [
              {
                text: "Mira walked into the common room of Crystal Quest Academy and stopped. Her cat familiar, Biscuit, was not on his favorite window cushion. His food bowl was tipped over, and tiny flour paw prints led toward the kitchen."
              },
              {
                text: "From behind the kitchen door came a soft clatter, then a guilty little \"mrrp.\" On the counter, the lid of the treat jar lay on its side.",
                question: {
                  question: "What can you infer Biscuit was doing?",
                  options: ["sleeping on his cushion", "sneaking into the treat jar", "hiding from a dragon"],
                  answer: 1,
                  explain: "Paw prints to the kitchen + clatter + open treat jar + guilty mrrp = treat heist! The story never says it — your brain solved it."
                }
              },
              {
                text: "Mira opened the door. Biscuit sat in a snowdrift of flour, ears flat, one paw still inside the jar. \"You know,\" Mira laughed, \"a real detective would have hidden the evidence.\"",
                question: {
                  question: "How does Mira feel about Biscuit's crime?",
                  options: ["furious", "amused", "scared"],
                  answer: 1,
                  explain: "She LAUGHED — the clue tells you she finds it funny, even though the author never writes the word amused."
                }
              }
            ]
          },
          {
            id: "lit-u3-c3-a4",
            type: "mc",
            modality: "verbal",
            title: "Quick Inference Check",
            question: "Luna walks into the academy dripping wet, her umbrella inside-out and her boots muddy. What can you infer?",
            options: [
              "It is stormy and windy outside",
              "Luna went swimming in the lake",
              "Luna loves dry weather",
              "The academy has no roof"
            ],
            answer: 0,
            explain: "Dripping + inside-out umbrella + mud = wind and rain outside. Clues plus what you know about storms!"
          },
          {
            id: "lit-u3-c3-a5",
            type: "dictation",
            modality: "writing",
            title: "Explain Your Inference",
            prompt: "Here are the clues: the dragon's food bowl is empty, and he keeps staring at the kitchen door. What can you infer about the dragon? Explain WHY, using the clues in your answer.",
            expectedKeywords: ["hungry", "because", "clue"],
            minWords: 10,
            modelAnswer: "I can infer the dragon is hungry, because the clues show his bowl is empty and he keeps staring at the kitchen where the food comes from."
          }
        ]
      },
      {
        id: "lit-u3-c4",
        title: "Cause and Effect, First to Last",
        activities: [
          {
            id: "lit-u3-c4-a1",
            type: "chant",
            modality: "audio",
            title: "The Cause-and-Effect Beat",
            bpm: 98,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "A cause is the WHY, the thing that came first,",
              "the effect's what happened — like a bubble that burst!",
              "First, next, then, last — keep events in a row,",
              "that's the order of the story, now you know!"
            ],
            checkQuestion: {
              question: "Which one happens FIRST?",
              options: ["the effect", "the cause", "they happen at the same time"],
              answer: 1
            }
          },
          {
            id: "lit-u3-c4-a2",
            type: "reading",
            modality: "verbal",
            title: "Storm Over Wyvern Rest",
            passage: [
              "On Thursday night, a storm slammed into the Wyvern Rest Sanctuary. The wind ripped a hole in the roof of the hatchling barn.",
              "Because of the hole, rain poured onto the hatchlings' nests. The keepers moved all twelve babies into the warm kitchen, where they slept in soup pots lined with blankets.",
              "The next morning, the older dragons helped repair the roof. Cinder carried nails in a little pouch, and by sunset the barn was as good as new."
            ],
            questions: [
              {
                question: "WHY did the keepers move the hatchlings? (Find the cause!)",
                options: [
                  "Rain was pouring in through the hole in the roof",
                  "The kitchen needed guarding",
                  "The babies wanted soup"
                ],
                answer: 0,
                explain: "Cause: the hole let rain pour onto the nests. Effect: the keepers moved the babies. The word BECAUSE points right at it!"
              },
              {
                question: "How many hatchlings were moved?",
                options: ["nine", "twelve", "twenty"],
                answer: 1,
                explain: "Twelve babies — a tiny number tucked in the middle of the action. Caught it? Detective points!",
                detail: true
              },
              {
                question: "Where did the hatchlings sleep?",
                options: ["in soup pots lined with blankets", "in the trophy room", "under Cinder's wing"],
                answer: 0,
                explain: "They slept in soup pots lined with blankets — possibly the cutest detail in the whole passage.",
                detail: true
              },
              {
                question: "What happened LAST in the story?",
                options: ["the storm hit", "the babies were moved", "the barn roof was fixed by sunset"],
                answer: 2,
                explain: "Order check: storm, hole, rain, move the babies, fix the roof. The repair finished by sunset comes last."
              }
            ]
          },
          {
            id: "lit-u3-c4-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Concert Countdown: Put It in Order",
            instructions: "Stellar Nine's concert prep got shuffled! Drop each event into its place in the sequence.",
            items: [
              { id: "i1", label: "The group rehearses the dances" },
              { id: "i2", label: "The crew builds the stage" },
              { id: "i3", label: "Fans fill the seats" },
              { id: "i4", label: "Stellar Nine performs the show" }
            ],
            targets: [
              { id: "t1", label: "First", accepts: ["i2"] },
              { id: "t2", label: "Next", accepts: ["i1"] },
              { id: "t3", label: "Then", accepts: ["i3"] },
              { id: "t4", label: "Last", accepts: ["i4"] }
            ]
          },
          {
            id: "lit-u3-c4-a4",
            type: "match",
            modality: "visual",
            title: "Cause Meets Effect",
            instructions: "Match each cause to the effect it sets off!",
            pairs: [
              ["Mochi knocked over the milk", "The floor got sticky"],
              ["Sora practiced every single day", "Her dancing got stronger"],
              ["The dragon sneezed sparks", "The curtain caught a tiny flame"],
              ["It rained all night on the quest", "The path turned to mud"]
            ]
          },
          {
            id: "lit-u3-c4-a5",
            type: "mc",
            modality: "verbal",
            title: "Spot the Cause",
            question: "\"Because Biscuit hid the chalk, Professor Bramble could not write on the board.\" What is the CAUSE?",
            options: [
              "Professor Bramble could not write",
              "Biscuit hid the chalk",
              "The board was clean",
              "Class was cancelled"
            ],
            answer: 1,
            explain: "The cause comes first and makes the effect happen. Biscuit hiding the chalk CAUSED the no-writing problem. Classic cat move."
          }
        ]
      }
    ]
  },

  // UNIT 4: SENTENCE SMITHY — forging strong sentences
  {
    id: "lit-u4",
    subject: "literacy",
    title: "Sentence Smithy",
    emoji: "⚒️",
    gradeLevel: 6,
    order: 4,
    description: "Forge strong sentences in the academy smithy — the right parts, the right joins, the right marks.",
    albertaOutcome: "Grade 6 ELA: sentence structure, parts of speech, conjunctions, and punctuation conventions.",
    concepts: [
      {
        id: "lit-u4-c1",
        title: "Complete Sentences vs. Fragments",
        activities: [
          {
            id: "lit-u4-c1-a1",
            type: "chant",
            modality: "audio",
            title: "The Who-and-Do Chant",
            bpm: 100,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "A sentence needs a WHO and a DO,",
              "a capital first and an end mark too!",
              "If a piece is missing, it's a fragment, friend —",
              "give it a who, a do, and an end!"
            ],
            checkQuestion: {
              question: "What does every complete sentence need?",
              options: ["at least ten words", "a who and a do", "an exclamation mark"],
              answer: 1
            }
          },
          {
            id: "lit-u4-c1-a2",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Sentence or Fragment Forge",
            instructions: "Test each piece of metal! Complete sentences go on the anvil. Broken fragments go in the scrap bin.",
            items: [
              { id: "i1", label: "The dragon sleeps." },
              { id: "i2", label: "Under the glowing moon." },
              { id: "i3", label: "Mochi chased the yarn." },
              { id: "i4", label: "Because of the storm." },
              { id: "i5", label: "Stellar Nine sang all night." },
              { id: "i6", label: "Running down the hall." }
            ],
            targets: [
              { id: "t1", label: "Complete sentence (anvil)", accepts: ["i1", "i3", "i5"] },
              { id: "t2", label: "Fragment (scrap bin)", accepts: ["i2", "i4", "i6"] }
            ]
          },
          {
            id: "lit-u4-c1-a3",
            type: "mc",
            modality: "verbal",
            title: "Forge Inspector",
            question: "Which one is a COMPLETE sentence?",
            options: [
              "Behind the crystal door.",
              "The kitten guards the tower.",
              "Singing in the rain all day.",
              "When the bell rang."
            ],
            answer: 1,
            explain: "It has a WHO (the kitten) and a DO (guards the tower). The others are fragments — pieces still waiting on the anvil."
          },
          {
            id: "lit-u4-c1-a4",
            type: "fill",
            modality: "verbal",
            title: "Name the Broken Piece",
            sentence: "\"Under the dragon's wing.\" is not a sentence — it is a ___ because it has no who or do.",
            answers: [{ value: "fragment", accept: ["fragmant", "fragement"] }],
            hint: "It starts with F and means a broken piece."
          },
          {
            id: "lit-u4-c1-a5",
            type: "write",
            modality: "writing",
            title: "Repair the Fragment",
            prompt: "Here is a broken fragment: \"Under the dragon's wing.\" Repair it into a complete sentence, then explain WHY the original was a fragment (what was it missing?).",
            structure: ["topic", "because"],
            minWords: 15
          }
        ]
      },
      {
        id: "lit-u4-c2",
        title: "Parts of Speech: Noun, Verb, Adjective, Adverb",
        activities: [
          {
            id: "lit-u4-c2-a1",
            type: "chant",
            modality: "audio",
            title: "The Parts-of-Speech Anthem",
            bpm: 102,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "A noun's a person, place, or thing,",
              "a verb's the action — dance and sing!",
              "Adjectives describe, like fluffy and bright,",
              "adverbs tell HOW, like quickly and quite!"
            ],
            checkQuestion: {
              question: "Which word is a VERB?",
              options: ["fluffy", "dance", "castle"],
              answer: 1
            }
          },
          {
            id: "lit-u4-c2-a2",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Word Forge Sorting",
            instructions: "Sort each word into the right tool rack at the smithy!",
            items: [
              { id: "i1", label: "castle" },
              { id: "i2", label: "kitten" },
              { id: "i3", label: "leaped" },
              { id: "i4", label: "sang" },
              { id: "i5", label: "fluffy" },
              { id: "i6", label: "quietly" }
            ],
            targets: [
              { id: "t1", label: "Noun (thing)", accepts: ["i1", "i2"] },
              { id: "t2", label: "Verb (action)", accepts: ["i3", "i4"] },
              { id: "t3", label: "Adjective (describer)", accepts: ["i5"] },
              { id: "t4", label: "Adverb (tells how)", accepts: ["i6"] }
            ]
          },
          {
            id: "lit-u4-c2-a3",
            type: "match",
            modality: "visual",
            title: "Job Titles of Words",
            instructions: "Every word has a job. Match the part of speech to its job description!",
            pairs: [
              ["noun", "a person, place, or thing"],
              ["verb", "an action word"],
              ["adjective", "describes a noun"],
              ["adverb", "tells how an action is done"]
            ]
          },
          {
            id: "lit-u4-c2-a4",
            type: "mc",
            modality: "verbal",
            title: "Find the Adverb",
            question: "In the sentence \"The brave knight sang loudly,\" which word is the ADVERB?",
            options: ["brave", "knight", "sang", "loudly"],
            answer: 3,
            explain: "LOUDLY tells HOW the knight sang. Most adverbs love wearing their -ly cape!"
          },
          {
            id: "lit-u4-c2-a5",
            type: "fill",
            modality: "verbal",
            title: "Describe That Cat",
            sentence: "In \"the fluffy cat,\" the word FLUFFY is an ___ because it describes the cat.",
            answers: [{ value: "adjective", accept: ["adjectiv", "ajective"] }],
            hint: "It's the describer word — the one from the chant that goes with fluffy and bright."
          }
        ]
      },
      {
        id: "lit-u4-c3",
        title: "Joining Ideas: and, but, because, so",
        activities: [
          {
            id: "lit-u4-c3-a1",
            type: "chant",
            modality: "audio",
            title: "The Joiner-Word Chant",
            bpm: 100,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "AND adds more, BUT flips it around,",
              "BECAUSE gives the reason, the why behind the sound!",
              "SO shows what happened next in line —",
              "join your ideas and your sentences shine!"
            ],
            checkQuestion: {
              question: "Which joiner word gives a REASON?",
              options: ["and", "because", "but"],
              answer: 1
            }
          },
          {
            id: "lit-u4-c3-a2",
            type: "fill",
            modality: "verbal",
            title: "Weld the Sentence",
            sentence: "Mochi wanted to nap, ___ the concert music was way too loud.",
            answers: [{ value: "but", accept: [] }],
            hint: "The second idea flips against the first one — which joiner flips things around?"
          },
          {
            id: "lit-u4-c3-a3",
            type: "mc",
            modality: "verbal",
            title: "Pick the Perfect Joiner",
            question: "\"Sora practiced the dance one hundred times, ___ she nailed it at the audition.\" Which joiner fits best?",
            options: ["but", "so", "because", "or"],
            answer: 1,
            explain: "SO shows the result: practicing led to nailing it. Cause first, result after — SO welds them together."
          },
          {
            id: "lit-u4-c3-a4",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Joiner Job Board",
            instructions: "Each joiner word has a job at the smithy. Drop each one on its job!",
            items: [
              { id: "i1", label: "and" },
              { id: "i2", label: "but" },
              { id: "i3", label: "because" },
              { id: "i4", label: "so" }
            ],
            targets: [
              { id: "t1", label: "adds more", accepts: ["i1"] },
              { id: "t2", label: "shows a flip or surprise", accepts: ["i2"] },
              { id: "t3", label: "gives a reason", accepts: ["i3"] },
              { id: "t4", label: "shows a result", accepts: ["i4"] }
            ]
          },
          {
            id: "lit-u4-c3-a5",
            type: "dictation",
            modality: "writing",
            title: "Build a Because Sentence",
            prompt: "Say one sentence with BECAUSE in it about a cat or a dragon. Then explain WHY adding a because makes your sentence stronger.",
            expectedKeywords: ["because", "reason"],
            minWords: 12,
            modelAnswer: "Dragons make great guards because they never sleep through danger. The because is the reason part — it tells the listener why my idea is true, so they believe me."
          }
        ]
      },
      {
        id: "lit-u4-c4",
        title: "Punctuation Power: Commas and Quotation Marks",
        activities: [
          {
            id: "lit-u4-c4-a1",
            type: "chant",
            modality: "audio",
            title: "The Punctuation Power Chant",
            bpm: 96,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "A comma is a tiny breath, a hop, a beat,",
              "quotation marks hug the words people speak!",
              "Open the quotes when the talking starts,",
              "close them at the end — punctuation smarts!"
            ],
            checkQuestion: {
              question: "What do quotation marks do?",
              options: ["end a sentence", "hug the words someone speaks", "make a word plural"],
              answer: 1
            }
          },
          {
            id: "lit-u4-c4-a2",
            type: "mc",
            modality: "verbal",
            title: "Quote Inspector",
            question: "Which sentence is punctuated correctly?",
            options: [
              "\"Let's fly to the tower,\" said Mira.",
              "Let's fly to the tower, said Mira.",
              "\"Let's fly to the tower said Mira.\"",
              "Let's fly \"to the tower,\" said. Mira"
            ],
            answer: 0,
            explain: "The quotation marks hug ONLY the spoken words, and a comma sits inside before the closing quote. Perfectly forged!"
          },
          {
            id: "lit-u4-c4-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Mark Match-Up",
            instructions: "Every punctuation mark has a power. Drop each mark on its power!",
            items: [
              { id: "i1", label: "comma ," },
              { id: "i2", label: "quotation marks \" \"" },
              { id: "i3", label: "period ." },
              { id: "i4", label: "question mark ?" }
            ],
            targets: [
              { id: "t1", label: "a small pause, or splits items in a list", accepts: ["i1"] },
              { id: "t2", label: "wraps around spoken words", accepts: ["i2"] },
              { id: "t3", label: "ends a telling sentence", accepts: ["i3"] },
              { id: "t4", label: "ends an asking sentence", accepts: ["i4"] }
            ]
          },
          {
            id: "lit-u4-c4-a4",
            type: "story",
            modality: "story",
            title: "The Day the Commas Went on Strike",
            pages: [
              {
                text: "One morning at Crystal Quest Academy, every comma vanished from every book. Professor Bramble read the lunch menu out loud without a single breath: \"Today we are serving fish soup cake and berries.\" The students gasped. Fish soup CAKE?"
              },
              {
                text: "\"You see,\" said the professor, \"commas keep ideas from smooshing together. With commas, the menu says: fish, soup, cake, and berries. Four foods — not one terrifying dessert.\"",
                question: {
                  question: "What job were the commas doing in the lunch menu?",
                  options: ["making the words louder", "separating the items in the list", "ending the sentence"],
                  answer: 1,
                  explain: "Commas split list items apart. Without them, fish + soup + cake smooshed into one gross mega-food!"
                }
              },
              {
                text: "Just then a first-year shouted, \"The commas are back!\" Sure enough, tiny curved marks came marching across the chalkboard like little tadpoles, hopping back into their sentences one pause at a time.",
                question: {
                  question: "The first-year's shout is wrapped in quotation marks. Why?",
                  options: ["because shouting needs decoration", "because those are the exact words the student spoke", "because the sentence is a question"],
                  answer: 1,
                  explain: "Quotation marks hug exact spoken words — they show the reader precisely what came out of the student's mouth."
                }
              }
            ]
          },
          {
            id: "lit-u4-c4-a5",
            type: "fill",
            modality: "verbal",
            title: "Wrap the Spoken Words",
            sentence: "When a character speaks in a story, put ___ marks around their exact words.",
            answers: [{ value: "quotation", accept: ["quote", "quotations"] }],
            hint: "They come in pairs and hug the talking, like in the chant!"
          }
        ]
      }
    ]
  },

  // UNIT 5: PARAGRAPH PALACE — building texts (write heavy)
  {
    id: "lit-u5",
    subject: "literacy",
    title: "Paragraph Palace",
    emoji: "🏰",
    gradeLevel: 7,
    order: 5,
    description: "Build paragraphs like castles — a strong gate, sturdy reason walls, and a grand finishing tower.",
    albertaOutcome: "Grade 7 ELA: organizing and creating texts — topic sentences, supporting reasons, evidence, conclusions.",
    concepts: [
      {
        id: "lit-u5-c1",
        title: "Topic Sentences: The Castle Gate",
        activities: [
          {
            id: "lit-u5-c1-a1",
            type: "chant",
            modality: "audio",
            title: "The Castle Gate Chant",
            bpm: 94,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "The topic sentence leads the way,",
              "it tells the reader what you'll say!",
              "Like a castle gate at the front of the wall,",
              "one strong sentence welcomes them all!"
            ],
            checkQuestion: {
              question: "Where does a topic sentence usually live?",
              options: ["at the end of the paragraph", "at the start of the paragraph", "hidden in the middle"],
              answer: 1
            }
          },
          {
            id: "lit-u5-c1-a2",
            type: "mc",
            modality: "verbal",
            title: "Pick the Strongest Gate",
            question: "You are writing a paragraph about why cats make great wizard familiars. Which is the BEST topic sentence?",
            options: [
              "Cats have whiskers.",
              "Cats make amazing familiars for three big reasons.",
              "One time I saw a cat.",
              "Dogs are loud."
            ],
            answer: 1,
            explain: "It announces the big idea AND promises reasons to come — a wide-open gate that invites the reader in."
          },
          {
            id: "lit-u5-c1-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Gate or Brick?",
            instructions: "Topic sentences are gates. Detail sentences are bricks in the wall. Sort them!",
            items: [
              { id: "i1", label: "Dragons are the best study buddies at the academy." },
              { id: "i2", label: "Their warm scales keep you cozy in the library." },
              { id: "i3", label: "Stellar Nine's concerts feel like pure magic." },
              { id: "i4", label: "The light show uses two hundred floating crystals." }
            ],
            targets: [
              { id: "t1", label: "Topic sentence (gate)", accepts: ["i1", "i3"] },
              { id: "t2", label: "Detail sentence (brick)", accepts: ["i2", "i4"] }
            ]
          },
          {
            id: "lit-u5-c1-a4",
            type: "write",
            modality: "writing",
            title: "Forge Your Own Gate",
            prompt: "Paragraph idea: \"Dragons make amazing study buddies.\" Write your own topic sentence that announces the big idea, then add one because-sentence explaining why.",
            structure: ["topic", "because"],
            minWords: 15
          },
          {
            id: "lit-u5-c1-a5",
            type: "write",
            modality: "writing",
            title: "Your Stellar Nine Pick",
            prompt: "If you joined Stellar Nine, which job would you want — main singer, lead dancer, or rapper? Write a topic sentence that announces your pick, then a because that explains why it fits you.",
            structure: ["topic", "because"],
            minWords: 15
          }
        ]
      },
      {
        id: "lit-u5-c2",
        title: "Because-Statements: Reason Walls",
        activities: [
          {
            id: "lit-u5-c2-a1",
            type: "chant",
            modality: "audio",
            title: "The Back-It-Up Chant",
            bpm: 104,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Don't just say it — back it up!",
              "BECAUSE is the handle on your reasoning cup!",
              "I think, I think, here's WHY it's true,",
              "a reason makes them listen to you!"
            ],
            checkQuestion: {
              question: "What does a BECAUSE add to your idea?",
              options: ["a reason", "a joke", "a comma"],
              answer: 0
            }
          },
          {
            id: "lit-u5-c2-a2",
            type: "mc",
            modality: "verbal",
            title: "Which Answer Has Armor?",
            question: "Three students answered \"Which familiar is best?\" Which answer is protected by a real reason?",
            options: [
              "Cats are the best.",
              "Cats are the best because they can sneak past guards without a sound.",
              "Cats. The end.",
              "I just like cats, okay?"
            ],
            answer: 1,
            explain: "Only one answer wears reason-armor: the BECAUSE explains why, so the idea can defend itself in battle."
          },
          {
            id: "lit-u5-c2-a3",
            type: "fill",
            modality: "verbal",
            title: "The Missing Reason Word",
            sentence: "I think Cinder is the bravest dragon ___ she flew straight into the storm to save the hatchlings.",
            answers: [{ value: "because", accept: ["becuase", "becase", "beacause"] }],
            hint: "It's the joiner word that carries a reason — the handle on your reasoning cup!"
          },
          {
            id: "lit-u5-c2-a4",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Armored or Unarmored?",
            instructions: "Sort the statements: which ones carry a real reason, and which are still unprotected?",
            items: [
              { id: "i1", label: "Quests are fun because you solve puzzles with friends." },
              { id: "i2", label: "Quests are fun." },
              { id: "i3", label: "Mochi deserves a medal because he found the moonstone collar." },
              { id: "i4", label: "Mochi deserves a medal." }
            ],
            targets: [
              { id: "t1", label: "Has a reason (armored)", accepts: ["i1", "i3"] },
              { id: "t2", label: "No reason yet (unarmored)", accepts: ["i2", "i4"] }
            ]
          },
          {
            id: "lit-u5-c2-a5",
            type: "write",
            modality: "writing",
            title: "The Great Quest-Pet Debate",
            prompt: "Which is the better quest companion: a cat or a dragon? Write your pick as a topic sentence, then give TWO because-statements that defend it.",
            structure: ["topic", "because"],
            minWords: 20
          }
        ]
      },
      {
        id: "lit-u5-c3",
        title: "Examples and Evidence: Show the Proof",
        activities: [
          {
            id: "lit-u5-c3-a1",
            type: "chant",
            modality: "audio",
            title: "The Show-the-Proof Chant",
            bpm: 100,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "A reason is good, but an example is gold,",
              "show me the proof, make your story bold!",
              "FOR EXAMPLE, ONE TIME, LIKE WHEN —",
              "evidence makes them believe you, friend!"
            ],
            checkQuestion: {
              question: "Which phrase usually starts a piece of evidence?",
              options: ["for example", "the end", "once upon a time"],
              answer: 0
            }
          },
          {
            id: "lit-u5-c3-a2",
            type: "match",
            modality: "visual",
            title: "Claim Meets Proof",
            instructions: "Match each claim to the evidence that proves it!",
            pairs: [
              ["Mochi is a clever cat", "He opened the latch with one paw"],
              ["Storms hit the sanctuary often", "The roof has been fixed three times this year"],
              ["Sora works incredibly hard", "She practices five hours every day"],
              ["The Whispering Marsh is dangerous", "Two quest teams turned back at its edge"]
            ]
          },
          {
            id: "lit-u5-c3-a3",
            type: "mc",
            modality: "verbal",
            title: "Spot the Evidence",
            question: "Claim: \"Dragons are gentle with small creatures.\" Which sentence is EVIDENCE for that claim?",
            options: [
              "Dragons are big.",
              "For example, Cinder carried a lost kitten home tucked in her wing.",
              "I think dragons are cool.",
              "Dragons can fly fast."
            ],
            answer: 1,
            explain: "Evidence is a specific example you could point to. Cinder carrying the kitten SHOWS gentleness instead of just saying it."
          },
          {
            id: "lit-u5-c3-a4",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Claim or Evidence Sort",
            instructions: "Drop each sentence into the right treasure chest: is it a claim, or is it evidence?",
            items: [
              { id: "i1", label: "Whisker Academy has the best library." },
              { id: "i2", label: "It holds twelve thousand scrolls and a nap loft." },
              { id: "i3", label: "Stellar Nine's new song is a hit." },
              { id: "i4", label: "It reached number one in three countries this week." }
            ],
            targets: [
              { id: "t1", label: "Claim (the big statement)", accepts: ["i1", "i3"] },
              { id: "t2", label: "Evidence (the proof)", accepts: ["i2", "i4"] }
            ]
          },
          {
            id: "lit-u5-c3-a5",
            type: "write",
            modality: "writing",
            title: "Prove It Like a Pro",
            prompt: "Claim: \"Practice makes you better at hard things.\" Write the claim as your topic sentence, add a because, then give ONE example as proof — from your own life, or from a Stellar Nine trainee's life.",
            structure: ["topic", "because", "example"],
            minWords: 25
          }
        ]
      },
      {
        id: "lit-u5-c4",
        title: "Wrapping Up: The Finishing Tower",
        activities: [
          {
            id: "lit-u5-c4-a1",
            type: "chant",
            modality: "audio",
            title: "The Wrap-It-Up Chant",
            bpm: 92,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Wrap it up like a gift with a bow,",
              "remind the reader what you want them to know!",
              "No brand-new stuff at the closing door —",
              "echo your big idea once more!"
            ],
            checkQuestion: {
              question: "A good conclusion should...",
              options: ["start a brand new topic", "echo the big idea one more time", "be skipped to save time"],
              answer: 1
            }
          },
          {
            id: "lit-u5-c4-a2",
            type: "mc",
            modality: "verbal",
            title: "Choose the Tower Top",
            question: "A paragraph argued that Wyvern Rest is a wonderful sanctuary. Which is the BEST concluding sentence?",
            options: [
              "Also, dragons have four legs.",
              "That is why Wyvern Rest truly is a haven where dragons heal and fly free.",
              "Anyway, here is a fact about volcanoes.",
              "The end!!!"
            ],
            answer: 1,
            explain: "It echoes the big idea with fresh words and closes the gate gently. No new topics, no random volcanoes."
          },
          {
            id: "lit-u5-c4-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Build the Paragraph Palace",
            instructions: "Stack the paragraph parts in order, from the gate to the tower top!",
            items: [
              { id: "i1", label: "Mochi is the finest detective at Whisker Academy." },
              { id: "i2", label: "He notices clues because he never rushes past small details." },
              { id: "i3", label: "For example, one black feather helped him solve the moonstone case." },
              { id: "i4", label: "That is why every mystery at the academy lands on Mochi's desk." }
            ],
            targets: [
              { id: "t1", label: "1. Topic sentence", accepts: ["i1"] },
              { id: "t2", label: "2. Because (reason)", accepts: ["i2"] },
              { id: "t3", label: "3. Example (proof)", accepts: ["i3"] },
              { id: "t4", label: "4. Conclusion", accepts: ["i4"] }
            ]
          },
          {
            id: "lit-u5-c4-a4",
            type: "match",
            modality: "visual",
            title: "Paragraph Part Nicknames",
            instructions: "Match each paragraph part to its castle nickname!",
            pairs: [
              ["topic sentence", "the castle gate"],
              ["because-statement", "the reason wall"],
              ["example", "the proof treasury"],
              ["conclusion", "the finishing tower"]
            ]
          },
          {
            id: "lit-u5-c4-a5",
            type: "write",
            modality: "writing",
            title: "Build a Whole Castle",
            prompt: "Write one FULL paragraph: \"Why ___ makes life better\" — pick cats, dragons, or music. Use all four parts: a topic sentence, a because, an example, and a wrap-up sentence that echoes your big idea.",
            structure: ["topic", "because", "example", "conclusion"],
            minWords: 35
          }
        ]
      }
    ]
  },

  // UNIT 6: EXPLAIN IT LIKE A HERO — reasoning out loud
  {
    id: "lit-u6",
    subject: "literacy",
    title: "Explain It Like a Hero",
    emoji: "🦸",
    gradeLevel: 7,
    order: 6,
    description: "Heroes don't just win — they explain HOW. Learn to say your thinking out loud like a victory speech.",
    albertaOutcome: "Grade 7 ELA: expressing, supporting, and explaining ideas and opinions with clear reasons.",
    concepts: [
      {
        id: "lit-u6-c1",
        title: "The What-Why-How Pattern",
        activities: [
          {
            id: "lit-u6-c1-a1",
            type: "chant",
            modality: "audio",
            title: "The What-Why-How Battle Cry",
            bpm: 100,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "WHAT is your answer, say it clear,",
              "WHY is your reason, the because right here!",
              "HOW did you get it, show your trail,",
              "What-Why-How and you cannot fail!"
            ],
            checkQuestion: {
              question: "In the hero pattern, what comes right after WHAT?",
              options: ["how", "why", "when"],
              answer: 1
            }
          },
          {
            id: "lit-u6-c1-a2",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Sort the Hero Speech",
            instructions: "A hero explained their wand choice. Drop each sentence on its part of the pattern!",
            items: [
              { id: "i1", label: "I picked the silver wand." },
              { id: "i2", label: "Because it felt light and steady in my hand." },
              { id: "i3", label: "I tested all three wands one by one before choosing." }
            ],
            targets: [
              { id: "t1", label: "WHAT (the answer)", accepts: ["i1"] },
              { id: "t2", label: "WHY (the reason)", accepts: ["i2"] },
              { id: "t3", label: "HOW (the trail you took)", accepts: ["i3"] }
            ]
          },
          {
            id: "lit-u6-c1-a3",
            type: "mc",
            modality: "verbal",
            title: "Find the Missing Piece",
            question: "Theo said: \"Dragons are the best companions.\" ...and then stopped talking. Which part of the hero pattern is MISSING?",
            options: ["the WHAT", "the WHY", "nothing — it's complete"],
            answer: 1,
            explain: "He gave the WHAT (his answer) but zero WHY. Without a reason, his idea has no shield. Heroes always bring the why!"
          },
          {
            id: "lit-u6-c1-a4",
            type: "dictation",
            modality: "writing",
            title: "Hero Speech: Favorite Season",
            prompt: "Pick your favorite season. Explain it with the full hero pattern: WHAT you picked, WHY you like it (use because!), and HOW it makes your days better.",
            expectedKeywords: ["because", "like"],
            minWords: 15,
            modelAnswer: "My favorite season is winter. I picked it because I love the quiet snow and cozy blankets. It makes my days better since I get hot chocolate and my cat sleeps on my lap all afternoon."
          },
          {
            id: "lit-u6-c1-a5",
            type: "dictation",
            modality: "writing",
            title: "Hero Speech: Song Coach",
            prompt: "A friend wants to learn a Stellar Nine song but doesn't know where to start. Give your advice in the hero pattern: WHAT they should do first, WHY, and HOW to begin practicing.",
            expectedKeywords: ["because", "first", "practice"],
            minWords: 15,
            modelAnswer: "First they should learn the chorus. I say that because the chorus repeats the most, so it gives the fastest win. They can practice by listening to it three times, then singing along slowly until it sticks."
          }
        ]
      },
      {
        id: "lit-u6-c2",
        title: "Explaining Your Math Thinking",
        activities: [
          {
            id: "lit-u6-c2-a1",
            type: "chant",
            modality: "audio",
            title: "The Show-Your-Steps Chant",
            bpm: 102,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Don't just shout the answer and run,",
              "tell me HOW the problem was done!",
              "First I did this, then I did that,",
              "explain your thinking — boom, just like that!"
            ],
            checkQuestion: {
              question: "A great math explanation tells...",
              options: ["only the final answer", "the steps you took to get there", "a funny riddle"],
              answer: 1
            }
          },
          {
            id: "lit-u6-c2-a2",
            type: "match",
            modality: "visual",
            title: "The Hero's Problem-Solving Trail",
            instructions: "Match each step of the trail to what a math hero does there!",
            pairs: [
              ["First", "read the problem slowly"],
              ["Next", "pick a strategy"],
              ["Then", "solve it step by step"],
              ["Last", "check that the answer makes sense"]
            ]
          },
          {
            id: "lit-u6-c2-a3",
            type: "mc",
            modality: "verbal",
            title: "Judge the Explanations",
            question: "Three students explained 6 × 4 = 24. Whose explanation would win the hero medal?",
            options: [
              "\"It's 24. Next question.\"",
              "\"I knew 6 × 2 is 12, and 4 is double 2, so I doubled 12 to get 24.\"",
              "\"My friend told me 24.\"",
              "\"24, because math.\""
            ],
            answer: 1,
            explain: "Medal winner! It shows the trail: start with a fact you know, then explain each move. Anyone could follow that path."
          },
          {
            id: "lit-u6-c2-a4",
            type: "dictation",
            modality: "writing",
            title: "Explain the Make-a-Ten Trick",
            prompt: "Mira solved 12 + 9 = 21 in her head. Explain HOW she could do it using the make-a-ten trick. Say each step like you're teaching it.",
            expectedKeywords: ["ten", "add", "then"],
            minWords: 12,
            modelAnswer: "First she takes 1 from the 12, which makes the 9 into a ten. Then she has 11 and 10 left, and 11 add 10 is 21. Making a ten makes adding way easier."
          },
          {
            id: "lit-u6-c2-a5",
            type: "dictation",
            modality: "writing",
            title: "Defend the Berry Split",
            prompt: "Three dragons share 15 silver berries equally and each gets 5. Don't just say the answer — explain WHY 15 divided by 3 is 5. How do you KNOW it's fair?",
            expectedKeywords: ["share", "each", "three"],
            minWords: 12,
            modelAnswer: "If you deal the 15 berries out one at a time to the three dragons, each dragon ends up with 5, because 5 and 5 and 5 makes 15. Every pile is the same size, so the share is fair."
          }
        ]
      },
      {
        id: "lit-u6-c3",
        title: "Defending an Opinion with Reasons",
        activities: [
          {
            id: "lit-u6-c3-a1",
            type: "chant",
            modality: "audio",
            title: "The Opinion Castle Chant",
            bpm: 98,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Your opinion's a castle, reasons are the wall,",
              "without any reasons the castle will fall!",
              "I think, BECAUSE, for EXAMPLE, you see —",
              "defend your idea like a hero, that's the key!"
            ],
            checkQuestion: {
              question: "What protects your opinion like a castle wall?",
              options: ["reasons", "glitter", "shouting louder"],
              answer: 0
            }
          },
          {
            id: "lit-u6-c3-a2",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Opinion or Reason?",
            instructions: "Sort the statements: is it the castle (an opinion), or part of the wall (a reason)?",
            items: [
              { id: "i1", label: "Cats are the best familiars." },
              { id: "i2", label: "They move silently on soft paws." },
              { id: "i3", label: "Stellar Nine's new song is amazing." },
              { id: "i4", label: "The chorus uses a three-part harmony." }
            ],
            targets: [
              { id: "t1", label: "Opinion (the castle)", accepts: ["i1", "i3"] },
              { id: "t2", label: "Reason (the wall)", accepts: ["i2", "i4"] }
            ]
          },
          {
            id: "lit-u6-c3-a3",
            type: "dictation",
            modality: "writing",
            title: "The Pets-at-School Debate",
            prompt: "Should pets be allowed at school? Say your opinion out loud, then defend it with TWO reasons. Start with \"I think...\" and use because.",
            expectedKeywords: ["think", "because"],
            minWords: 15,
            modelAnswer: "I think pets should be allowed at school, because petting an animal helps kids calm down when they feel stressed, and because caring for a pet teaches responsibility every single day."
          },
          {
            id: "lit-u6-c3-a4",
            type: "dictation",
            modality: "writing",
            title: "The Magic Power Showdown",
            prompt: "Which is the better magic power: flying, or talking to animals? Defend your pick like a hero — give a because AND one example of when the power would save the day.",
            expectedKeywords: ["because", "example"],
            minWords: 15,
            modelAnswer: "Talking to animals is better, because animals see and hear things people miss. For example, if a dragon hatchling went missing, I could just ask the birds where it flew, and the quest would be solved by lunch."
          },
          {
            id: "lit-u6-c3-a5",
            type: "mc",
            modality: "verbal",
            title: "Judge the Defense",
            question: "Two heroes share the opinion \"Morning is the best time of day.\" Whose defense would hold up in the academy debate hall?",
            options: [
              "\"Morning is best. Trust me.\"",
              "\"Morning is best because the world is quiet, and for example, I get the whole couch and a purring cat before anyone wakes up.\"",
              "\"Morning is best because it just is.\"",
              "\"MORNING! MORNING! MORNING!\""
            ],
            answer: 1,
            explain: "Opinion + because + for example = a castle with walls. Saying it louder or saying \"just because\" builds no wall at all."
          }
        ]
      }
    ]
  }
];
