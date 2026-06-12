// Crystal Quest Academy — Science, Social Studies, Health, PE & Arts starter content
// Follows src/content/SCHEMA.md exactly.

export default [
  // ===========================================================
  // SCIENCE
  // ===========================================================
  {
    id: "sci-u1",
    subject: "science",
    title: "Ecosystem Explorers",
    emoji: "🦊",
    gradeLevel: 7,
    order: 1,
    description: "Journey through the Whispering Forest and discover how every plant and animal is connected.",
    albertaOutcome: "Science 7 Unit A: Interactions and Ecosystems — food chains, food webs, roles of organisms, human impacts.",
    concepts: [
      {
        id: "sci-u1-c1",
        title: "Food Chains and Food Webs",
        activities: [
          {
            id: "sci-u1-c1-a1",
            type: "reading",
            modality: "verbal",
            title: "The Forest Energy Quest",
            passage: [
              "Every ecosystem runs on energy, and the energy starts with the sun. Plants are called producers because they make their own food using sunlight. Grass, trees, and berry bushes are all producers. They are like the kitchens of the forest.",
              "Animals cannot make their own food, so they are called consumers. A rabbit eats grass, and a fox eats the rabbit. That path of energy — grass to rabbit to fox — is called a food chain. When lots of food chains connect and criss-cross, they make a food web.",
              "There is one more secret team: the decomposers. Mushrooms, worms, and tiny bacteria break down dead plants and animals and return the nutrients to the soil. Without decomposers, the forest would be buried in old leaves forever!"
            ],
            questions: [
              {
                question: "Why are plants called producers?",
                options: ["They eat other plants", "They make their own food using sunlight", "They break down dead things"],
                answer: 1,
                explain: "Producers PRODUCE (make) their own food from sunlight. Animals can't do that!"
              },
              {
                question: "Which living things were named as decomposers in the passage?",
                options: ["Foxes and rabbits", "Grass and trees", "Mushrooms, worms, and bacteria"],
                answer: 2,
                explain: "Decomposers like mushrooms, worms, and bacteria break down dead stuff and feed the soil.",
                detail: true
              }
            ]
          },
          {
            id: "sci-u1-c1-a2",
            type: "chant",
            modality: "audio",
            title: "The Energy Flow Chant",
            bpm: 100,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Producers make food from the light of the sun",
              "Consumers eat others, they can't make their own",
              "Decomposers clean up when the living is done",
              "Energy flows from the sun to the bone!"
            ],
            checkQuestion: {
              question: "Who makes food from sunlight?",
              options: ["Consumers", "Producers", "Decomposers"],
              answer: 1
            }
          },
          {
            id: "sci-u1-c1-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Sort the Forest Crew",
            instructions: "The dragon librarian mixed up the ecosystem scrolls! Sort each living thing into the right group.",
            items: [
              { id: "i1", label: "Berry bush" },
              { id: "i2", label: "Rabbit" },
              { id: "i3", label: "Mushroom" },
              { id: "i4", label: "Grass" },
              { id: "i5", label: "Fox" },
              { id: "i6", label: "Earthworm" }
            ],
            targets: [
              { id: "t1", label: "Producers (make food)", accepts: ["i1", "i4"] },
              { id: "t2", label: "Consumers (eat others)", accepts: ["i2", "i5"] },
              { id: "t3", label: "Decomposers (break down)", accepts: ["i3", "i6"] }
            ]
          },
          {
            id: "sci-u1-c1-a4",
            type: "mc",
            modality: "story",
            title: "Web or Chain?",
            question: "Whiskers the cat scout drew the forest's energy paths and they criss-crossed everywhere! A food WEB is different from a food chain because a food web...",
            options: [
              "only has one path of energy",
              "shows many food chains connected together",
              "only includes plants",
              "is made of spider silk"
            ],
            answer: 1,
            explain: "A food chain is one path, like grass → rabbit → fox. A food web is lots of chains linked up, because most animals eat more than one thing!"
          }
        ]
      },
      {
        id: "sci-u1-c2",
        title: "How Humans Change Ecosystems",
        activities: [
          {
            id: "sci-u1-c2-a1",
            type: "story",
            modality: "story",
            title: "The Vanishing Pond",
            pages: [
              {
                text: "Nova the cat mage loved the pond behind Crystal Quest Academy. Frogs sang there at night, dragonflies zipped over the water, and herons came to fish. It was a whole tiny world — an ecosystem — and every creature had a job."
              },
              {
                text: "One spring, builders drained half the pond to make a parking lot. The frogs had nowhere to lay their eggs. With fewer frogs, the insects they used to eat exploded in number. The herons left because there were fewer fish.",
                question: {
                  question: "Why did the insect numbers explode?",
                  options: [
                    "The insects liked the parking lot",
                    "The frogs that ate them were gone",
                    "The herons fed the insects"
                  ],
                  answer: 1,
                  explain: "Everything is connected! Take away the frogs, and the insects they ate have no predator — so their numbers shoot up."
                }
              },
              {
                text: "Nova and her friends did not give up. They asked the town to protect the rest of the pond, planted reeds along the edge, and built a rain garden to keep the water clean. Slowly, the frog song came back. Humans can harm ecosystems — but we can also help heal them.",
                question: {
                  question: "What is one way the friends helped the pond recover?",
                  options: [
                    "They built a bigger parking lot",
                    "They planted reeds and protected the pond",
                    "They brought in more insects"
                  ],
                  answer: 1,
                  explain: "Protecting habitat and planting native plants are real ways people help ecosystems recover."
                }
              }
            ]
          },
          {
            id: "sci-u1-c2-a2",
            type: "chant",
            modality: "audio",
            title: "Connected Chant",
            bpm: 96,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Cut down a forest, the animals roam",
              "Pollute a river, the fish lose their home",
              "Everything's connected, what we do matters too",
              "Protect, restore — it starts with you!"
            ],
            checkQuestion: {
              question: "What happens to animals when their habitat is destroyed?",
              options: ["Nothing changes", "They lose their home", "They build cities"],
              answer: 1
            }
          },
          {
            id: "sci-u1-c2-a3",
            type: "mc",
            modality: "verbal",
            title: "Helpful or Harmful?",
            question: "Which human action usually HELPS an ecosystem?",
            options: [
              "Dumping waste water into a stream",
              "Paving over a wetland",
              "Planting native trees along a riverbank",
              "Leaving litter on the trail"
            ],
            answer: 2,
            explain: "Native trees give animals food and shelter, hold the soil, and keep the water clean. The other choices all damage habitats."
          },
          {
            id: "sci-u1-c2-a4",
            type: "dictation",
            modality: "writing",
            title: "Eco-Guardian Report",
            prompt: "Explain ONE way humans can harm an ecosystem and ONE way humans can help it. Say your answer out loud or type it.",
            expectedKeywords: ["habitat", "pollut", "protect", "plant"],
            minWords: 10,
            modelAnswer: "Humans can harm an ecosystem by polluting water or destroying habitat, and they can help by protecting natural areas and planting native plants."
          }
        ]
      }
    ]
  },
  {
    id: "sci-u2",
    subject: "science",
    title: "Plant Power",
    emoji: "🌱",
    gradeLevel: 7,
    order: 2,
    description: "Grow magical knowledge in the Academy greenhouse — discover what plants need and all the amazing things they give us.",
    albertaOutcome: "Science 7 Unit B: Plants for Food and Fibre — plant needs, growth, and how people use plants.",
    concepts: [
      {
        id: "sci-u2-c1",
        title: "What Plants Need and How They Grow",
        activities: [
          {
            id: "sci-u2-c1-a1",
            type: "chant",
            modality: "audio",
            title: "Grow, Plant, Grow!",
            bpm: 104,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Sunlight, water, air, and soil",
              "That's the recipe, no need to boil",
              "Leaves catch light to make plant food",
              "Photosynthesis — that's the mood!"
            ],
            checkQuestion: {
              question: "What do leaves use sunlight for?",
              options: ["To stay warm", "To make food (photosynthesis)", "To scare bugs away"],
              answer: 1
            }
          },
          {
            id: "sci-u2-c1-a2",
            type: "fill",
            modality: "verbal",
            title: "The Greenhouse Spell",
            sentence: "Plants make their own food using sunlight in a process called ___. Their ___ take in water from the soil.",
            answers: [
              { value: "photosynthesis", accept: ["fotosynthesis", "photosynthisis", "photo synthesis"] },
              { value: "roots", accept: ["root"] }
            ],
            hint: "Photo means light, and the underground parts drink the water."
          },
          {
            id: "sci-u2-c1-a3",
            type: "match",
            modality: "visual",
            title: "Plant Part Powers",
            instructions: "Match each plant part to its special power!",
            pairs: [
              ["Roots", "Take in water and hold the plant in the soil"],
              ["Stem", "Carries water up like a straw"],
              ["Leaves", "Catch sunlight to make food"],
              ["Flower", "Makes seeds for new plants"],
              ["Seed", "A baby plant with a packed lunch"]
            ]
          },
          {
            id: "sci-u2-c1-a4",
            type: "mc",
            modality: "story",
            title: "The Wilting Mystery",
            question: "Sparkle the cat forgot to water her dragonmint plant and it wilted. Why does a plant droop without water?",
            options: [
              "Water keeps the stem and leaves firm, like air in a balloon",
              "Plants only drink water at night",
              "The plant is sleeping",
              "Water makes plants heavier so they stand up"
            ],
            answer: 0,
            explain: "Water fills the plant's cells and keeps them firm — like a blown-up balloon. No water means floppy, droopy leaves."
          }
        ]
      },
      {
        id: "sci-u2-c2",
        title: "Plants People Use for Food and Fibre",
        activities: [
          {
            id: "sci-u2-c2-a1",
            type: "reading",
            modality: "verbal",
            title: "Gifts from the Green World",
            passage: [
              "Look around you — plants are everywhere, even when you can't see them! The cereal you ate this morning came from grain plants like wheat or oats. The cotton in your T-shirt grew as fluffy fibre around the seeds of a cotton plant. Even the pages of a book started as trees.",
              "In Alberta, farmers grow huge fields of wheat, barley, and canola. Canola has bright yellow flowers, and its seeds are pressed to make cooking oil. Crops grown for eating are called food crops. Plants grown for making things — like cotton, flax, and trees for lumber — are called fibre crops.",
              "People have been breeding plants for thousands of years, choosing seeds from the strongest, tastiest plants to grow the next crop. That is why today's corn, apples, and wheat look very different from their wild ancestors!"
            ],
            questions: [
              {
                question: "What is canola used for?",
                options: ["Making cooking oil from its seeds", "Weaving T-shirts", "Building houses"],
                answer: 0,
                explain: "Canola seeds get pressed to squeeze out cooking oil. Those yellow fields in Alberta are canola!"
              },
              {
                question: "Which of these is a FIBRE crop?",
                options: ["Wheat", "Cotton", "Barley"],
                answer: 1,
                explain: "Cotton is grown for fibre to make fabric. Wheat and barley are food crops.",
                detail: true
              }
            ]
          },
          {
            id: "sci-u2-c2-a2",
            type: "chant",
            modality: "audio",
            title: "Food and Fibre Chant",
            bpm: 100,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Wheat for bread and oats for stew",
              "Food crops feed me, food crops feed you",
              "Cotton for shirts and trees for the floor",
              "Fibre crops make things — that's what they're for!"
            ],
            checkQuestion: {
              question: "What are fibre crops for?",
              options: ["Eating", "Making things like fabric and lumber", "Decoration only"],
              answer: 1
            }
          },
          {
            id: "sci-u2-c2-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Stock the Academy Storeroom",
            instructions: "Sort each plant into the right storeroom shelf: food crop or fibre crop!",
            items: [
              { id: "i1", label: "Wheat" },
              { id: "i2", label: "Cotton" },
              { id: "i3", label: "Canola" },
              { id: "i4", label: "Trees for lumber" },
              { id: "i5", label: "Potatoes" },
              { id: "i6", label: "Flax for linen" }
            ],
            targets: [
              { id: "t1", label: "Food crops", accepts: ["i1", "i3", "i5"] },
              { id: "t2", label: "Fibre crops", accepts: ["i2", "i4", "i6"] }
            ]
          },
          {
            id: "sci-u2-c2-a4",
            type: "mc",
            modality: "story",
            title: "Plant Detective",
            question: "In the Academy orchard, Detective Mochi the cat compares a tiny sour wild apple to a big sweet modern one. Why do today's apples look so different from wild apples from long ago?",
            options: [
              "Wild apples were painted red",
              "People kept choosing and planting seeds from the best apples over many years",
              "Apples change colour every century by magic",
              "Wild apples were actually oranges"
            ],
            answer: 1,
            explain: "It's called selective breeding — people pick the biggest, sweetest fruit and plant ITS seeds, over and over, for hundreds of years."
          }
        ]
      }
    ]
  },
  {
    id: "sci-u3",
    subject: "science",
    title: "Heat Heroes",
    emoji: "🔥",
    gradeLevel: 7,
    order: 3,
    description: "Train with the fire dragons to master the secrets of heat, temperature, and dancing particles.",
    albertaOutcome: "Science 7 Unit C: Heat and Temperature — particle model, heat vs temperature, conduction, convection, radiation.",
    concepts: [
      {
        id: "sci-u3-c1",
        title: "Heat vs Temperature: The Particle Model",
        activities: [
          {
            id: "sci-u3-c1-a1",
            type: "chant",
            modality: "audio",
            title: "Particle Dance Chant",
            bpm: 108,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Everything is made of particles, tiny and small",
              "Heat them up and they dance off the wall",
              "Cool them down and they barely sway",
              "Temperature measures how fast they play!"
            ],
            checkQuestion: {
              question: "What happens to particles when you heat them?",
              options: ["They move faster", "They stop moving", "They disappear"],
              answer: 0
            }
          },
          {
            id: "sci-u3-c1-a2",
            type: "mc",
            modality: "verbal",
            title: "Dragon's Hot Question",
            question: "Ember the dragon asks: what is temperature really measuring?",
            options: [
              "How big something is",
              "How fast the particles inside are moving, on average",
              "How red something looks",
              "How much something weighs"
            ],
            answer: 1,
            explain: "Temperature measures the average speed of the particles. Fast particles = hot. Slow particles = cold. Heat is the ENERGY that moves between things."
          },
          {
            id: "sci-u3-c1-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Particle Party Sorter",
            instructions: "How are the particles behaving? Place each example with the right particle state!",
            items: [
              { id: "i1", label: "Ice cube" },
              { id: "i2", label: "Glass of water" },
              { id: "i3", label: "Steam from a kettle" },
              { id: "i4", label: "Frozen lake" },
              { id: "i5", label: "Juice in a cup" },
              { id: "i6", label: "Dragon's hot breath (gas)" }
            ],
            targets: [
              { id: "t1", label: "Solid: particles packed tight, vibrating in place", accepts: ["i1", "i4"] },
              { id: "t2", label: "Liquid: particles slide past each other", accepts: ["i2", "i5"] },
              { id: "t3", label: "Gas: particles zoom around freely", accepts: ["i3", "i6"] }
            ]
          },
          {
            id: "sci-u3-c1-a4",
            type: "dictation",
            modality: "writing",
            title: "Explain It Like a Heat Hero",
            prompt: "Use the particle model to explain what happens inside an ice cube when it melts. Say your answer out loud or type it.",
            expectedKeywords: ["particles", "faster", "heat", "move"],
            minWords: 10,
            modelAnswer: "When the ice cube warms up, heat energy makes the particles vibrate faster and faster until they break free of their spots and slide past each other, turning the solid into liquid water."
          }
        ]
      },
      {
        id: "sci-u3-c2",
        title: "How Heat Moves: Conduction, Convection, Radiation",
        activities: [
          {
            id: "sci-u3-c2-a1",
            type: "chant",
            modality: "audio",
            title: "Three Ways Heat Travels",
            bpm: 100,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Conduction is touching, heat passes through",
              "A metal spoon in soup warms up — it's true!",
              "Convection is rising, hot air and hot streams",
              "Radiation needs nothing — it's sunbeam dreams!"
            ],
            checkQuestion: {
              question: "How does the sun's heat reach Earth across empty space?",
              options: ["Conduction", "Convection", "Radiation"],
              answer: 2
            }
          },
          {
            id: "sci-u3-c2-a2",
            type: "match",
            modality: "visual",
            title: "Match the Heat Move",
            instructions: "Match each example to the way heat is moving!",
            pairs: [
              ["A metal spoon gets hot in soup", "Conduction"],
              ["Warm air rises above a campfire", "Convection"],
              ["You feel the sun's warmth on your face", "Radiation"],
              ["A hot water bottle warms your cold hands", "Conduction"],
              ["Hot water rises and cool water sinks in a pot", "Convection"]
            ]
          },
          {
            id: "sci-u3-c2-a3",
            type: "story",
            modality: "story",
            title: "The Frozen Tower Trial",
            pages: [
              {
                text: "To earn her Fire Crest, Nova had to warm the Frozen Tower using all three heat moves. First she pressed a heated copper coin against the icy door handle. The metal touched the ice, and heat flowed straight from the hot coin into the cold handle until the ice cracked away."
              },
              {
                text: "Inside, Nova lit the great hearth. The warm air above the flames rose to the ceiling, and the cold air sank down to take its place. Around and around the air flowed, carrying heat through the whole tower like a slow whirlpool.",
                question: {
                  question: "Warm air rising and cold air sinking is called...",
                  options: ["Conduction", "Convection", "Radiation"],
                  answer: 1,
                  explain: "Convection is heat moving in a current — warm liquid or gas rises, cool sinks, and around it goes!"
                }
              },
              {
                text: "At the top of the tower, frozen Sir Whiskers the cat knight could not be touched by air or flame — he was sealed behind glass. So Nova aimed sunlight through the window with a mirror. The warm rays travelled right through the glass and thawed him. \"Radiation,\" purred Sir Whiskers. \"Heat that travels as invisible rays — no touching needed!\"",
                question: {
                  question: "Why was radiation the only way to warm Sir Whiskers?",
                  options: [
                    "He was behind glass, so nothing could touch him — but rays could pass through",
                    "He was too cold for fire",
                    "Cats only absorb radiation"
                  ],
                  answer: 0,
                  explain: "Radiation travels as rays and doesn't need to touch or flow — it even crosses empty space, like sunlight reaching Earth."
                }
              }
            ]
          },
          {
            id: "sci-u3-c2-a4",
            type: "fill",
            modality: "verbal",
            title: "Heat Spellbook Blanks",
            sentence: "Heat moving through things that touch is called ___. Heat carried by rising warm air or water is called ___.",
            answers: [
              { value: "conduction", accept: ["conducsion", "conducton"] },
              { value: "convection", accept: ["convecsion", "convektion"] }
            ],
            hint: "Con-DUC-tion is direct contact. Con-VEC-tion moves in a vortex, like a current."
          }
        ]
      }
    ]
  },
  {
    id: "sci-u4",
    subject: "science",
    title: "Structure Smarts",
    emoji: "🏗️",
    gradeLevel: 7,
    order: 4,
    description: "Help the Academy engineers build towers, bridges, and dragon perches that won't fall down!",
    albertaOutcome: "Science 7 Unit D: Structures and Forces — types of structures, strength and stability, forces acting on structures.",
    concepts: [
      {
        id: "sci-u4-c1",
        title: "Types of Structures and What Makes Them Strong",
        activities: [
          {
            id: "sci-u4-c1-a1",
            type: "chant",
            modality: "audio",
            title: "Strong Structure Chant",
            bpm: 96,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Solid like a dam, all in one piece",
              "Frame like a tower, bars that never cease",
              "Shell like an egg, curved and thin",
              "Triangles make it strong — let the building begin!"
            ],
            checkQuestion: {
              question: "Which shape makes structures extra strong?",
              options: ["Circle", "Triangle", "Squiggle"],
              answer: 1
            }
          },
          {
            id: "sci-u4-c1-a2",
            type: "match",
            modality: "visual",
            title: "Name That Structure",
            instructions: "Match each structure to its type!",
            pairs: [
              ["A concrete dam", "Solid structure"],
              ["A playground climbing frame", "Frame structure"],
              ["An egg shell", "Shell structure"],
              ["A bicycle helmet", "Shell structure"],
              ["The Eiffel Tower's metal skeleton", "Frame structure"],
              ["A brick wall", "Solid structure"]
            ]
          },
          {
            id: "sci-u4-c1-a3",
            type: "mc",
            modality: "story",
            title: "The Dragon Perch Problem",
            question: "The Academy needs a tall perch that can hold a heavy dragon but uses as little material as possible. Which design is smartest?",
            options: [
              "A solid block of stone",
              "A frame tower made of bars with triangle bracing",
              "A thin paper tube",
              "A pile of pillows"
            ],
            answer: 1,
            explain: "Frame structures are strong but light — and triangles can't be squished out of shape the way squares can. That's why towers and cranes are full of them!"
          },
          {
            id: "sci-u4-c1-a4",
            type: "reading",
            modality: "verbal",
            title: "Secrets of Things That Stand",
            passage: [
              "Why doesn't a skyscraper tip over in the wind? Engineers think hard about stability — how well a structure resists falling. A wide base helps a lot. That is why a pyramid is so stable: it is widest at the bottom and light at the top.",
              "Engineers also choose shapes carefully. A square frame can twist sideways into a squished diamond, but a triangle cannot change shape without breaking a side. Adding a diagonal bar to a square turns it into two triangles. This trick is called bracing, and you can spot it on bridges, cranes, and power towers everywhere.",
              "Even an egg is an engineering marvel. Its curved shell spreads any push out across the whole surface, so a thin, light shell can protect the chick inside. Helmets, domes, and turtle shells use the same curved-shell trick."
            ],
            questions: [
              {
                question: "Why are pyramids so stable?",
                options: ["They are widest at the bottom", "They are made of gold", "They are hollow"],
                answer: 0,
                explain: "A wide base and most of the weight low down makes a structure really hard to tip over."
              },
              {
                question: "What does adding a diagonal bar to a square frame do?",
                options: ["Makes it heavier and weaker", "Turns it into two triangles so it can't twist", "Makes it look fancy"],
                answer: 1,
                explain: "That diagonal bar is called bracing — it turns one wobbly square into two strong triangles.",
                detail: true
              }
            ]
          }
        ]
      },
      {
        id: "sci-u4-c2",
        title: "Forces on Structures",
        activities: [
          {
            id: "sci-u4-c2-a1",
            type: "chant",
            modality: "audio",
            title: "Forces Chant",
            bpm: 102,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Compression squishes, pushes it tight",
              "Tension stretches with all of its might",
              "Torsion twists and shear slides past",
              "Know your forces, build it to last!"
            ],
            checkQuestion: {
              question: "Which force STRETCHES a structure?",
              options: ["Compression", "Tension", "Torsion"],
              answer: 1
            }
          },
          {
            id: "sci-u4-c2-a2",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Force Finder",
            instructions: "The bridge trolls are testing forces! Place each example with the force it shows.",
            items: [
              { id: "i1", label: "Squeezing a sponge" },
              { id: "i2", label: "Pulling a rope in tug-of-war" },
              { id: "i3", label: "Wringing out a wet towel" },
              { id: "i4", label: "A heavy dragon standing on a pillar" },
              { id: "i5", label: "A stretched guitar string" },
              { id: "i6", label: "Twisting open a jar lid" }
            ],
            targets: [
              { id: "t1", label: "Compression (squishing)", accepts: ["i1", "i4"] },
              { id: "t2", label: "Tension (stretching)", accepts: ["i2", "i5"] },
              { id: "t3", label: "Torsion (twisting)", accepts: ["i3", "i6"] }
            ]
          },
          {
            id: "sci-u4-c2-a3",
            type: "fill",
            modality: "verbal",
            title: "Load the Bridge",
            sentence: "The weight of the structure itself is called the ___ load. The extra weight of people, snow, or dragons crossing is called the ___ load.",
            answers: [
              { value: "dead", accept: ["ded"] },
              { value: "live", accept: ["liv"] }
            ],
            hint: "One load never moves (it IS the bridge). The other one is alive and moving!"
          },
          {
            id: "sci-u4-c2-a4",
            type: "mc",
            modality: "story",
            title: "Why Did It Wobble?",
            question: "A rope bridge sways and dips when the cat knights march across it. The marching knights are an example of...",
            options: ["A dead load", "A live load", "Radiation", "A decomposer"],
            answer: 1,
            explain: "Live loads are the changing, moving weights a structure must carry — people, snow, wind, or marching cat knights!"
          }
        ]
      }
    ]
  },
  {
    id: "sci-u5",
    subject: "science",
    title: "Planet Earth",
    emoji: "🌍",
    gradeLevel: 7,
    order: 5,
    description: "Dig into the deep magic of rocks, volcanoes, and the slow forces that reshape our planet.",
    albertaOutcome: "Science 7 Unit E: Planet Earth — rock types, the rock cycle, weathering, erosion, and Earth's changing surface.",
    concepts: [
      {
        id: "sci-u5-c1",
        title: "Rocks and the Rock Cycle",
        activities: [
          {
            id: "sci-u5-c1-a1",
            type: "chant",
            modality: "audio",
            title: "Rock Cycle Chant",
            bpm: 98,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Igneous rock from the fire below",
              "Sedimentary layers stack up slow",
              "Metamorphic changes with heat and squeeze",
              "Rocks keep cycling, no end to these!"
            ],
            checkQuestion: {
              question: "Which rock type forms from cooled melted rock?",
              options: ["Igneous", "Sedimentary", "Metamorphic"],
              answer: 0
            }
          },
          {
            id: "sci-u5-c1-a2",
            type: "match",
            modality: "visual",
            title: "Rock Type Match-Up",
            instructions: "Match each clue to the right rock type!",
            pairs: [
              ["Formed when melted rock (magma or lava) cools", "Igneous"],
              ["Made of layers of sand and mud pressed together", "Sedimentary"],
              ["An old rock changed by heat and pressure", "Metamorphic"],
              ["Often holds fossils between its layers", "Sedimentary"],
              ["Granite and basalt are examples", "Igneous"],
              ["Marble (changed limestone) is an example", "Metamorphic"]
            ]
          },
          {
            id: "sci-u5-c1-a3",
            type: "story",
            modality: "story",
            title: "Pebble the Rock's Epic Quest",
            pages: [
              {
                text: "Deep under a volcano lived a blob of melted rock called magma. One day the volcano erupted, and the magma burst out as lava, cooled in the air, and hardened into a small dark rock. \"I'm igneous!\" said Pebble proudly. \"Born of fire!\""
              },
              {
                text: "For thousands of years, rain and ice cracked little grains off Pebble. Rivers carried the grains to a lake, where they settled in layers with sand and shells. Slowly the layers got squashed and glued into new rock. \"Now I'm sedimentary,\" said the grains. \"Built from layers!\"",
                question: {
                  question: "How did the sedimentary rock form?",
                  options: [
                    "Lava cooled quickly",
                    "Layers of grains got pressed and cemented together",
                    "A wizard cast a spell"
                  ],
                  answer: 1,
                  explain: "Sedimentary rock forms when layers of sediment — sand, mud, shells — get squashed and naturally glued together over ages."
                }
              },
              {
                text: "Ages later, mountains pushed the layered rock deep underground, where it was baked and squeezed until its crystals changed completely. \"Metamorphic!\" it announced. \"Transformed!\" And one day, it may melt back into magma and begin the quest again. That endless journey is called the rock cycle.",
                question: {
                  question: "What changes a rock into metamorphic rock?",
                  options: ["Wind and rain", "Heat and pressure deep underground", "Being painted"],
                  answer: 1,
                  explain: "Meta-MORPH means change of form — deep heat and squeezing transform the rock without fully melting it."
                }
              }
            ]
          },
          {
            id: "sci-u5-c1-a4",
            type: "mc",
            modality: "verbal",
            title: "Fossil Finder",
            question: "If you wanted to hunt for dinosaur fossils in Alberta's badlands, which rock type should you search?",
            options: ["Igneous", "Sedimentary", "Metamorphic", "Lava that is still hot"],
            answer: 1,
            explain: "Fossils form when creatures get buried in soft layers of mud and sand that turn into sedimentary rock. Alberta's badlands are full of it — that's why so many dinosaurs are found there!"
          }
        ]
      },
      {
        id: "sci-u5-c2",
        title: "Erosion and Earth's Changing Surface",
        activities: [
          {
            id: "sci-u5-c2-a1",
            type: "chant",
            modality: "audio",
            title: "Wear It Down Chant",
            bpm: 100,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Weathering breaks the rock apart",
              "Wind, water, ice — that's just the start",
              "Erosion carries the pieces away",
              "Mountains turn to sand someday!"
            ],
            checkQuestion: {
              question: "What does erosion do?",
              options: ["Breaks rock in place", "Carries broken pieces away", "Makes new volcanoes"],
              answer: 1
            }
          },
          {
            id: "sci-u5-c2-a2",
            type: "reading",
            modality: "verbal",
            title: "The Slow Sculptors",
            passage: [
              "Earth's surface is always changing, but most of the changes happen too slowly to watch. First, weathering breaks rock apart. Water seeps into cracks, freezes, and expands, prying the rock open like a tiny crowbar. Plant roots push into cracks too, and wind-blown sand scrapes surfaces smooth.",
              "Next comes erosion: moving water, wind, and ice carry the broken pieces somewhere new. Rivers are mighty movers — over millions of years, rivers carved Alberta's badlands into strange and beautiful hoodoo towers. Glaciers, which are slow rivers of ice, bulldozed huge valleys across Canada during the ice ages.",
              "Finally, deposition happens when the moving water or wind slows down and drops its load of sediment. Beaches, sand dunes, and river deltas are all built this way. Break, carry, drop — the slow sculptors never stop working."
            ],
            questions: [
              {
                question: "What is the difference between weathering and erosion?",
                options: [
                  "Weathering breaks rock apart; erosion carries the pieces away",
                  "They are exactly the same thing",
                  "Weathering only happens in winter"
                ],
                answer: 0,
                explain: "Weathering = breaking. Erosion = moving. They work as a team to wear down the land."
              },
              {
                question: "What carved the hoodoos in Alberta's badlands?",
                options: ["Volcanoes", "Rivers and water over millions of years", "Earthquakes"],
                answer: 1,
                explain: "Flowing water slowly carved the badlands and their hoodoo towers over millions of years.",
                detail: true
              }
            ]
          },
          {
            id: "sci-u5-c2-a3",
            type: "dictation",
            modality: "writing",
            title: "The Crumbling Cliff Report",
            prompt: "Explain how water can break a rock apart in winter, using the words freeze and expand. Say your answer out loud or type it.",
            expectedKeywords: ["water", "freez", "expand", "crack"],
            minWords: 10,
            modelAnswer: "Water seeps into a crack in the rock, and when it freezes it expands and takes up more room, pushing the crack wider until the rock splits apart."
          },
          {
            id: "sci-u5-c2-a4",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Break, Carry, or Drop?",
            instructions: "Sort each event into the right stage: weathering, erosion, or deposition!",
            items: [
              { id: "i1", label: "Ice cracks a boulder apart" },
              { id: "i2", label: "A river sweeps pebbles downstream" },
              { id: "i3", label: "Sand settles to build a beach" },
              { id: "i4", label: "Tree roots split a rock" },
              { id: "i5", label: "Wind carries dust across the prairie" },
              { id: "i6", label: "A river delta grows at the sea" }
            ],
            targets: [
              { id: "t1", label: "Weathering (breaking)", accepts: ["i1", "i4"] },
              { id: "t2", label: "Erosion (carrying)", accepts: ["i2", "i5"] },
              { id: "t3", label: "Deposition (dropping)", accepts: ["i3", "i6"] }
            ]
          }
        ]
      }
    ]
  },

  // ===========================================================
  // SOCIAL STUDIES
  // ===========================================================
  {
    id: "soc-u1",
    subject: "social",
    title: "Canada Begins",
    emoji: "🍁",
    gradeLevel: 7,
    order: 1,
    description: "Travel back in time to meet the first peoples of this land and discover how Canada became a country.",
    albertaOutcome: "Social Studies 7.1: Toward Confederation — First Nations, Inuit and Métis peoples, the fur trade, New France, and Confederation in 1867.",
    concepts: [
      {
        id: "soc-u1-c1",
        title: "First Nations, Inuit and Métis: The First Peoples",
        activities: [
          {
            id: "soc-u1-c1-a1",
            type: "reading",
            modality: "verbal",
            title: "The First Peoples of This Land",
            passage: [
              "Long before Canada existed — for thousands and thousands of years — this land was home to many nations of people. First Nations peoples lived all across the land, with hundreds of different nations, languages, and ways of life. The Blackfoot, Cree, Dene, Haudenosaunee, and Mi'kmaq are just a few of them. Each nation had its own government, stories, ceremonies, and deep knowledge of the land.",
              "In the far north, the Inuit made their home in the Arctic. They were brilliant inventors, building warm shelters from snow, sewing waterproof clothing, and travelling by dog sled and kayak — a boat design the whole world still uses today.",
              "Later, a new people grew from the families of First Nations women and European fur traders: the Métis. The Métis created their own language, called Michif, their own music and dance, and their own strong communities. First Nations, Inuit and Métis peoples are all still here today, keeping their cultures, languages, and traditions alive and strong."
            ],
            questions: [
              {
                question: "How long have First Nations peoples lived on this land?",
                options: ["About 100 years", "Since Confederation in 1867", "For thousands and thousands of years"],
                answer: 2,
                explain: "First Nations peoples have been here for thousands of years — long, long before Canada was a country."
              },
              {
                question: "What is the name of the Métis language?",
                options: ["Michif", "Inuktitut", "French"],
                answer: 0,
                explain: "Michif is the Métis people's own language, blending Cree and French.",
                detail: true
              }
            ]
          },
          {
            id: "soc-u1-c1-a2",
            type: "chant",
            modality: "audio",
            title: "First Peoples Chant",
            bpm: 92,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "First Nations, Inuit, and Métis too",
              "Three groups of peoples, each one with their view",
              "Here for thousands of years on this land",
              "Still here today, strong cultures stand!"
            ],
            checkQuestion: {
              question: "Which three groups are the Indigenous peoples of Canada?",
              options: [
                "First Nations, Inuit, and Métis",
                "English, French, and Spanish",
                "Vikings, pirates, and knights"
              ],
              answer: 0
            }
          },
          {
            id: "soc-u1-c1-a3",
            type: "match",
            modality: "visual",
            title: "Peoples and Knowledge",
            instructions: "Match each fact to the people it describes!",
            pairs: [
              ["Hundreds of nations and languages across the land", "First Nations"],
              ["Arctic peoples who invented the kayak", "Inuit"],
              ["New nation with Cree and French roots; speak Michif", "Métis"],
              ["The Blackfoot and Cree are two of these nations", "First Nations"],
              ["Known for jigging dance and fiddle music", "Métis"]
            ]
          },
          {
            id: "soc-u1-c1-a4",
            type: "mc",
            modality: "story",
            title: "Knowledge Keepers",
            question: "How did many First Nations pass important knowledge and history from one generation to the next?",
            options: [
              "They didn't keep any history",
              "Through oral tradition — stories, songs, and ceremonies taught by Elders",
              "Only by writing books",
              "By guessing"
            ],
            answer: 1,
            explain: "Oral tradition means knowledge carried in stories, songs, and ceremonies. Elders are the respected keepers and teachers of that knowledge — a living library!"
          }
        ]
      },
      {
        id: "soc-u1-c2",
        title: "The Fur Trade and New France",
        activities: [
          {
            id: "soc-u1-c2-a1",
            type: "story",
            modality: "story",
            title: "The Trading Post Quest",
            pages: [
              {
                text: "In the 1600s, ships from France crossed the ocean to the land they called New France, along the St. Lawrence River. The French wanted one treasure more than gold: beaver fur. Back in Europe, fancy hats made of beaver felt were the biggest fashion craze, like a sold-out concert everyone wanted tickets to."
              },
              {
                text: "But the French newcomers didn't know the land. First Nations peoples did. They knew the rivers like songs and were expert trappers and traders long before Europeans arrived. So the fur trade became a partnership: First Nations trappers traded furs for European goods like metal pots, tools, and cloth.",
                question: {
                  question: "Why did the French need First Nations trading partners?",
                  options: [
                    "First Nations peoples knew the land, rivers, and trapping",
                    "The French were afraid of beavers",
                    "First Nations peoples owned all the ships"
                  ],
                  answer: 0,
                  explain: "First Nations peoples had deep knowledge of the land and were skilled trappers and traders — the fur trade could not have happened without them."
                }
              },
              {
                text: "Voyageurs — tough canoe paddlers — carried furs and goods across huge distances, singing songs to keep their paddles in rhythm. Two big companies, the Hudson's Bay Company and the North West Company, raced to build trading posts across the land. The fur trade changed lives on both sides, and from its partnerships the Métis Nation was born.",
                question: {
                  question: "What did voyageurs do?",
                  options: [
                    "Built castles in France",
                    "Paddled canoes long distances carrying furs and goods",
                    "Made beaver hats in Paris"
                  ],
                  answer: 1,
                  explain: "Voyageurs paddled giant canoes for weeks at a time, singing paddling songs to keep the beat — the original travel playlist!"
                }
              }
            ]
          },
          {
            id: "soc-u1-c2-a2",
            type: "chant",
            modality: "audio",
            title: "Voyageur Paddle Chant",
            bpm: 90,
            intro: "Paddle to the beat like a voyageur! Lines repeat twice.",
            lines: [
              "Beaver fur for hats was the trade of the day",
              "First Nations trappers showed the way",
              "Pots and tools and cloth changed hands",
              "Canoes full of furs crossed the rivers and lands!"
            ],
            checkQuestion: {
              question: "What fur was most wanted for European hats?",
              options: ["Beaver", "Tiger", "Dragon"],
              answer: 0
            }
          },
          {
            id: "soc-u1-c2-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Pack the Trading Canoe",
            instructions: "Sort the trade goods! Which goods came FROM First Nations trappers, and which came FROM European traders?",
            items: [
              { id: "i1", label: "Beaver pelts" },
              { id: "i2", label: "Metal cooking pots" },
              { id: "i3", label: "Knowledge of rivers and trails" },
              { id: "i4", label: "Wool blankets and cloth" },
              { id: "i5", label: "Snowshoes and pemmican" },
              { id: "i6", label: "Metal axes and tools" }
            ],
            targets: [
              { id: "t1", label: "From First Nations trappers", accepts: ["i1", "i3", "i5"] },
              { id: "t2", label: "From European traders", accepts: ["i2", "i4", "i6"] }
            ]
          },
          {
            id: "soc-u1-c2-a4",
            type: "mc",
            modality: "verbal",
            title: "Two Fur Trade Rivals",
            question: "Which two big companies competed in the fur trade?",
            options: [
              "The Maple Syrup Company and the Snow Company",
              "The Hudson's Bay Company and the North West Company",
              "The Beaver Band and Stellar Nine",
              "The Railway Company and the Gold Company"
            ],
            answer: 1,
            explain: "The Hudson's Bay Company and the North West Company raced each other to trade for furs across the land. They later joined into one company."
          }
        ]
      },
      {
        id: "soc-u1-c3",
        title: "The Road to Confederation, 1867",
        activities: [
          {
            id: "soc-u1-c3-a1",
            type: "reading",
            modality: "verbal",
            title: "How Canada Became a Country",
            passage: [
              "By the 1860s, Britain ruled several separate colonies in North America: Canada West (now Ontario), Canada East (now Quebec), New Brunswick, and Nova Scotia. The colonies had problems. They worried the United States might try to take them over, trade between them was clumsy, and each colony was too small to build big things like railways alone.",
              "So colony leaders held big meetings — at Charlottetown and Quebec City — to talk about joining together. The deal they worked out was called Confederation. On July 1, 1867, the British North America Act made four provinces into one new country: the Dominion of Canada. Sir John A. Macdonald became the first prime minister.",
              "It is important to know who was NOT invited to those meetings. First Nations, Inuit and Métis peoples — who had lived on the land for thousands of years — were not asked for their consent, even though the new country was being planned on their homelands. That unfairness caused harm that Canada is still working to repair today."
            ],
            questions: [
              {
                question: "What happened on July 1, 1867?",
                options: [
                  "The fur trade began",
                  "Four provinces joined to become the Dominion of Canada",
                  "The railway was finished"
                ],
                answer: 1,
                explain: "Confederation day! Ontario, Quebec, New Brunswick, and Nova Scotia became one country called Canada."
              },
              {
                question: "Who was left out of the Confederation meetings?",
                options: [
                  "First Nations, Inuit and Métis peoples",
                  "The British",
                  "Sir John A. Macdonald"
                ],
                answer: 0,
                explain: "Indigenous peoples were not invited or asked, even though it was their homeland. That was deeply unfair, and it matters when we tell Canada's story.",
                detail: true
              }
            ]
          },
          {
            id: "soc-u1-c3-a2",
            type: "chant",
            modality: "audio",
            title: "1867 Chant",
            bpm: 100,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Eighteen sixty-seven, July the first",
              "Four little colonies took the plunge first",
              "Ontario, Quebec, and the Maritime two",
              "Nova Scotia, New Brunswick — Canada grew!"
            ],
            checkQuestion: {
              question: "In what year was Confederation?",
              options: ["1776", "1867", "1967"],
              answer: 1
            }
          },
          {
            id: "soc-u1-c3-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Confederation Sorting Quest",
            instructions: "Sort the provinces! Which four joined at Confederation in 1867, and which joined later?",
            items: [
              { id: "i1", label: "Ontario" },
              { id: "i2", label: "Quebec" },
              { id: "i3", label: "Nova Scotia" },
              { id: "i4", label: "New Brunswick" },
              { id: "i5", label: "British Columbia" },
              { id: "i6", label: "Alberta" }
            ],
            targets: [
              { id: "t1", label: "Joined in 1867", accepts: ["i1", "i2", "i3", "i4"] },
              { id: "t2", label: "Joined later", accepts: ["i5", "i6"] }
            ]
          },
          {
            id: "soc-u1-c3-a4",
            type: "mc",
            modality: "story",
            title: "Why Join Together?",
            question: "Which of these was a REAL reason the colonies joined in Confederation?",
            options: [
              "They wanted to share one giant cat",
              "They feared the United States might take them over and wanted to be stronger together",
              "They all loved the same K-pop group",
              "Britain forced them to fight a dragon"
            ],
            answer: 1,
            explain: "Safety in numbers! Together the colonies could defend themselves better, trade more easily, and build big projects like railways."
          }
        ]
      }
    ]
  },
  {
    id: "soc-u2",
    subject: "social",
    title: "Canada Grows",
    emoji: "🚂",
    gradeLevel: 7,
    order: 2,
    description: "Ride the rails west and discover who built Canada, who came to live here, and who paid a heavy price.",
    albertaOutcome: "Social Studies 7.2: Following Confederation — the railway, westward expansion, immigration, and impacts on First Nations and Métis peoples.",
    concepts: [
      {
        id: "soc-u2-c1",
        title: "Building the Railway and Westward Expansion",
        activities: [
          {
            id: "soc-u2-c1-a1",
            type: "chant",
            modality: "audio",
            title: "Railway Rhythm Chant",
            bpm: 104,
            intro: "Chant to the chug of the train! Lines repeat twice.",
            lines: [
              "Sea to sea, the railway grew",
              "Eighteen eighty-five, the last spike flew",
              "Mountains, prairies, forests crossed",
              "Built by workers at a heavy cost!"
            ],
            checkQuestion: {
              question: "When was the last spike of the railway driven in?",
              options: ["1867", "1885", "1999"],
              answer: 1
            }
          },
          {
            id: "soc-u2-c1-a2",
            type: "reading",
            modality: "verbal",
            title: "The Ribbon of Steel",
            passage: [
              "When British Columbia agreed to join Canada in 1871, it asked for a promise: build a railway connecting it to the east. The Canadian Pacific Railway was a monster project — thousands of kilometres of track across swamps, prairies, and the towering Rocky Mountains.",
              "The work was dangerous and hard. Thousands of workers came from China to build the most dangerous mountain sections, blasting tunnels through solid rock. Many Chinese workers were paid less than other workers and many died doing the riskiest jobs. Their courage and skill helped build Canada, but they were treated very unfairly — and after the railway was done, Canada even charged Chinese newcomers an unfair fee called a head tax.",
              "On November 7, 1885, the last spike was hammered in at Craigellachie, British Columbia. Trains could now run from sea to sea. The railway carried settlers west onto the prairies — but those prairies were already the homelands of First Nations and Métis peoples, and the railway brought enormous changes to their lives."
            ],
            questions: [
              {
                question: "Why was the railway built?",
                options: [
                  "British Columbia made it a condition of joining Canada",
                  "To transport dragons",
                  "To replace all the canoes"
                ],
                answer: 0,
                explain: "British Columbia said: connect us by rail, and we'll join Canada. The railway sewed the country together."
              },
              {
                question: "Which workers built the most dangerous mountain sections for less pay?",
                options: ["Workers from China", "The colony leaders", "The voyageurs"],
                answer: 0,
                explain: "Thousands of Chinese workers did the riskiest blasting and tunnelling, were paid less, and were treated unfairly. Remembering them honestly is part of the story.",
                detail: true
              }
            ]
          },
          {
            id: "soc-u2-c1-a3",
            type: "mc",
            modality: "story",
            title: "Sea to Sea",
            question: "Imagine standing on the empty prairie in 1886 as the first trains roll through. What big change did the finished railway bring to the prairies?",
            options: [
              "Nothing changed at all",
              "Settlers could travel west quickly, and towns grew along the tracks",
              "The prairies were turned into an ocean",
              "Everyone moved east instead"
            ],
            answer: 1,
            explain: "The railway was like a fast-travel route: settlers, mail, and goods poured west, and new towns popped up along the line — on lands that were already Indigenous homelands."
          },
          {
            id: "soc-u2-c1-a4",
            type: "match",
            modality: "visual",
            title: "Railway Fact Match",
            instructions: "Match each railway clue to its answer!",
            pairs: [
              ["1871", "British Columbia joins Canada, asking for a railway"],
              ["1885", "The last spike is driven at Craigellachie"],
              ["Chinese workers", "Built the most dangerous mountain sections"],
              ["Head tax", "Unfair fee Canada charged Chinese newcomers"],
              ["The finished railway", "Carried settlers west across the prairies"]
            ]
          }
        ]
      },
      {
        id: "soc-u2-c2",
        title: "Immigration: Who Came to Canada",
        activities: [
          {
            id: "soc-u2-c2-a1",
            type: "chant",
            modality: "audio",
            title: "New Home Chant",
            bpm: 98,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Free land out west, the posters said",
              "Families packed up, full of hope and dread",
              "From Ukraine, China, Europe they came",
              "Each one carried a dream and a name!"
            ],
            checkQuestion: {
              question: "What did government posters promise settlers?",
              options: ["Free land on the prairies", "Free dragons", "Free concert tickets"],
              answer: 0
            }
          },
          {
            id: "soc-u2-c2-a2",
            type: "story",
            modality: "story",
            title: "Kateryna's Prairie Journey",
            pages: [
              {
                text: "In 1899, nine-year-old Kateryna stood on a ship's deck with her family, watching her village in Ukraine disappear behind the waves. In her pocket she kept a tiny cloth bag of seeds from her grandmother's garden. The posters had promised free farmland in Canada — 160 acres for ten dollars — and her parents had traded everything they owned for tickets."
              },
              {
                text: "The journey was long: weeks on the crowded ship, then days on a rattling train heading west across forests and plains that seemed to never end. When they finally reached their land in Alberta, there was no house, no barn — just grass to the horizon. Kateryna's family dug a sod house out of the earth itself for their first winter.",
                question: {
                  question: "What did Kateryna's family build for their first winter?",
                  options: ["A stone castle", "A sod house made of earth", "A treehouse"],
                  answer: 1,
                  explain: "Many prairie settlers' first homes were sod houses — bricks of earth and grass roots. Warm in winter, but the roof sometimes dripped mud!"
                }
              },
              {
                text: "It was hard, lonely work, but they were not alone for long. Neighbours from Ukraine, Germany, Scandinavia, and many other places settled nearby, sharing tools and harvests. In spring, Kateryna planted her grandmother's seeds. Not every newcomer was treated fairly — some, like Chinese immigrants, faced unfair laws — but together, wave after wave of newcomers helped shape the Canada we know.",
                question: {
                  question: "Why did so many families like Kateryna's come to Canada?",
                  options: [
                    "For the promise of free farmland and a new start",
                    "To go to a music festival",
                    "Because the ocean was warm"
                  ],
                  answer: 0,
                  explain: "Canada advertised free prairie farmland around the world, and families came hoping for land and a better life."
                }
              }
            ]
          },
          {
            id: "soc-u2-c2-a3",
            type: "match",
            modality: "visual",
            title: "Newcomers Match",
            instructions: "Match each group or thing to its place in the immigration story!",
            pairs: [
              ["Ukrainian settlers", "Farmed the prairies and built sod houses"],
              ["Chinese workers", "Built the railway, then faced an unfair head tax"],
              ["The Homestead Act offer", "160 acres of farmland for ten dollars"],
              ["Government posters", "Advertised free land across Europe"],
              ["Sod house", "A first home made of earth bricks"]
            ]
          },
          {
            id: "soc-u2-c2-a4",
            type: "mc",
            modality: "verbal",
            title: "Fair or Unfair?",
            question: "Were all newcomers to Canada treated equally?",
            options: [
              "Yes, everyone was treated exactly the same",
              "No — some groups, like Chinese immigrants, faced unfair laws such as the head tax",
              "No one was allowed in at all",
              "Only cats were allowed to immigrate"
            ],
            answer: 1,
            explain: "Canada welcomed some newcomers and treated others unfairly. The head tax made Chinese families pay a special fee no one else paid. Canada has since apologized for it."
          }
        ]
      },
      {
        id: "soc-u2-c3",
        title: "How Confederation Affected First Nations and Métis Peoples",
        activities: [
          {
            id: "soc-u2-c3-a1",
            type: "reading",
            modality: "verbal",
            title: "Promises Made, Promises Broken",
            passage: [
              "As Canada grew west, the government signed agreements called treaties with First Nations. In the treaties, First Nations agreed to share the land, and Canada promised things in return: reserve lands, payments, tools, and help in hard times. First Nations leaders signed to protect their people's future. But Canada broke many of its promises, and First Nations were moved onto small reserves while settlers took the wide prairies. The buffalo — the centre of life for Plains nations — were hunted until they nearly disappeared, and many communities faced terrible hunger.",
              "The government also took children. For over a hundred years, First Nations, Inuit and Métis children were sent away from their families to residential schools. At these schools, children were punished for speaking their languages and were often treated badly. Children felt lonely and scared, and many were hurt. Families were not allowed to keep their kids at home. It was deeply wrong, and the pain it caused still affects families today.",
              "The Métis fought to protect their lands and rights too, led by Louis Riel. Today, Indigenous peoples are strong: rebuilding languages, running their own schools, and teaching all Canadians the true history. Canada calls this work reconciliation — facing the truth honestly and working to make things right. Learning this history, like you are right now, is part of it."
            ],
            questions: [
              {
                question: "What were treaties supposed to be?",
                options: [
                  "Agreements to share the land, with promises Canada was supposed to keep",
                  "Birthday presents",
                  "Train tickets"
                ],
                answer: 0,
                explain: "Treaties were solemn agreements between nations. First Nations kept their side, but Canada broke many of its promises."
              },
              {
                question: "What happened to children at residential schools?",
                options: [
                  "They were taken from their families and punished for speaking their languages",
                  "They got to stay home with their families",
                  "They were taught in their own languages"
                ],
                answer: 0,
                explain: "Children were taken far from home and not allowed to speak their languages or practise their cultures. It was very wrong, and we learn about it so it is never forgotten or repeated.",
                detail: true
              },
              {
                question: "What does reconciliation mean?",
                options: [
                  "Forgetting the past",
                  "Facing the truth honestly and working to make things right",
                  "Building more railways"
                ],
                answer: 1,
                explain: "Reconciliation means telling the truth about what happened and taking real action to repair the harm — everyone in Canada has a part in it."
              }
            ]
          },
          {
            id: "soc-u2-c3-a2",
            type: "chant",
            modality: "audio",
            title: "Truth and Strength Chant",
            bpm: 88,
            intro: "Chant along, steady and strong. Lines repeat twice.",
            lines: [
              "Treaties were promises, meant to be kept",
              "Canada broke them while First Nations wept",
              "But the nations stayed strong, their cultures survive",
              "Truth and respect keep the future alive!"
            ],
            checkQuestion: {
              question: "What happened to many treaty promises?",
              options: ["Canada broke them", "They were all kept perfectly", "They were never written down"],
              answer: 0
            }
          },
          {
            id: "soc-u2-c3-a3",
            type: "mc",
            modality: "story",
            title: "The Métis Stand Up",
            question: "Who was Louis Riel?",
            options: [
              "A famous railway engineer",
              "A Métis leader who fought to protect Métis lands and rights",
              "The first prime minister of Canada",
              "A fur trade company owner"
            ],
            answer: 1,
            explain: "Louis Riel led the Métis in standing up for their lands and rights when settlers and the government moved in. Today he is honoured as a founder of Manitoba."
          },
          {
            id: "soc-u2-c3-a4",
            type: "dictation",
            modality: "writing",
            title: "Speak the Truth",
            prompt: "Explain one way Confederation and westward expansion were unfair to First Nations or Métis peoples, and why it matters to learn about it today. Say your answer out loud or type it.",
            expectedKeywords: ["treat", "land", "school", "unfair"],
            minWords: 12,
            modelAnswer: "Canada broke treaty promises and took First Nations and Métis lands, and children were sent to residential schools where they could not speak their languages. Learning the truth matters so we can respect Indigenous peoples and help make things right."
          }
        ]
      }
    ]
  },

  // ===========================================================
  // HEALTH
  // ===========================================================
  {
    id: "health-u1",
    subject: "health",
    title: "Wellness Warriors",
    emoji: "💗",
    gradeLevel: 7,
    order: 1,
    description: "Train your heart and mind like a hero — master big feelings, build awesome friendships, and level up your goals.",
    albertaOutcome: "Alberta Health & Life Skills 7: emotional wellbeing, healthy relationships and communication, goal setting and personal growth.",
    concepts: [
      {
        id: "health-u1-c1",
        title: "Feelings and Big Emotions",
        activities: [
          {
            id: "health-u1-c1-a1",
            type: "chant",
            modality: "audio",
            title: "Cool Dragon Breathing Chant",
            bpm: 80,
            intro: "Chant slowly and breathe with the beat. Lines repeat twice.",
            lines: [
              "Big feelings rise like a dragon's flame",
              "Name it to tame it — give it a name",
              "Breathe in for four, breathe out for more",
              "The wave rolls back like it did before!"
            ],
            checkQuestion: {
              question: "What is the first step to taming a big feeling?",
              options: ["Ignore it forever", "Name it", "Yell about it"],
              answer: 1
            }
          },
          {
            id: "health-u1-c1-a2",
            type: "story",
            modality: "story",
            title: "Nova and the Storm Inside",
            pages: [
              {
                text: "Nova the cat mage had practised her potion for weeks. But during the Academy exam, her cauldron bubbled over and splattered everywhere. Her face went hot. Her paws clenched. A storm of anger and embarrassment swirled inside her chest, and she wanted to knock the whole cauldron off the table."
              },
              {
                text: "Then she remembered Professor Ember's lesson: \"A feeling is a wave, not a flood. Name it, and it loses its power over you.\" Nova whispered to herself, \"I am angry. I am embarrassed.\" Naming the storm didn't make it vanish — but it made it feel smaller, like a dragon shrinking to kitten size.",
                question: {
                  question: "What did Nova do FIRST to handle her big feeling?",
                  options: ["She knocked the cauldron over", "She named her feelings", "She ran out of the room"],
                  answer: 1,
                  explain: "Naming a feeling — \"I am angry\" — is a real brain trick. It calms the alarm part of your brain so the thinking part can take over."
                }
              },
              {
                text: "Nova took four slow dragon breaths — in through the nose, out long and slow like a careful flame. Her shoulders dropped. Then she raised her paw and asked for a cloth and a second try. She didn't get a perfect mark that day, but she earned something better: she had ridden the wave instead of being flooded by it.",
                question: {
                  question: "What helped Nova's body calm down?",
                  options: ["Slow, deep breaths", "Holding her breath", "Yelling at the cauldron"],
                  answer: 0,
                  explain: "Slow breathing — especially a long, slow breath OUT — tells your body the emergency is over. It works for cat mages and for kids!"
                }
              }
            ]
          },
          {
            id: "health-u1-c1-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Calm-Down Toolbox",
            instructions: "Sort the choices: which ones HELP when you have a big feeling, and which ones make it WORSE?",
            items: [
              { id: "i1", label: "Take five slow breaths" },
              { id: "i2", label: "Yell mean words at someone" },
              { id: "i3", label: "Name the feeling out loud" },
              { id: "i4", label: "Slam doors and throw things" },
              { id: "i5", label: "Move your body or take a walk" },
              { id: "i6", label: "Pretend the feeling isn't there forever" }
            ],
            targets: [
              { id: "t1", label: "Helps the storm pass", accepts: ["i1", "i3", "i5"] },
              { id: "t2", label: "Makes the storm bigger", accepts: ["i2", "i4", "i6"] }
            ]
          },
          {
            id: "health-u1-c1-a4",
            type: "mc",
            modality: "verbal",
            title: "Feelings Are Messengers",
            question: "Which of these is TRUE about emotions?",
            options: [
              "Some feelings are bad and you should never have them",
              "All feelings are okay to have — it's what you DO with them that matters",
              "Strong people never feel scared or sad",
              "Anger means something is wrong with you"
            ],
            answer: 1,
            explain: "Every feeling — even anger, fear, and jealousy — is a normal messenger. Feelings are never wrong; actions can be. Heroes feel everything and choose wisely."
          }
        ]
      },
      {
        id: "health-u1-c2",
        title: "Healthy Friendships and Kind Communication",
        activities: [
          {
            id: "health-u1-c2-a1",
            type: "chant",
            modality: "audio",
            title: "True Friend Chant",
            bpm: 100,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "A true friend listens and lets you be you",
              "Cheers when you win and stays when you're blue",
              "Speak with an I, not a blaming you",
              "Kind and honest — that's the friendship crew!"
            ],
            checkQuestion: {
              question: "How should you start a sentence when something bothers you?",
              options: ["\"You always...\"", "\"I feel...\"", "\"Everyone hates...\""],
              answer: 1
            }
          },
          {
            id: "health-u1-c2-a2",
            type: "match",
            modality: "visual",
            title: "Friendship Signals",
            instructions: "Match each situation to the signal it sends: healthy friendship or warning sign!",
            pairs: [
              ["They cheer for you when you do well", "Healthy: real support"],
              ["They make fun of you and say it's \"just a joke\"", "Warning sign: disguised meanness"],
              ["They listen when you say no", "Healthy: respects boundaries"],
              ["They threaten to stop being your friend to get their way", "Warning sign: controlling"],
              ["You can be your true self around them", "Healthy: acceptance"],
              ["They share your secrets with others", "Warning sign: broken trust"]
            ]
          },
          {
            id: "health-u1-c2-a3",
            type: "mc",
            modality: "verbal",
            title: "The I-Message Spell",
            question: "Your friend keeps grabbing your pencil case without asking. Which is the best I-message?",
            options: [
              "\"You're so annoying, stop it!\"",
              "\"I feel frustrated when my stuff gets taken without asking. Please ask me first.\"",
              "Say nothing and stay mad for a week",
              "Grab their pencil case to get even"
            ],
            answer: 1,
            explain: "An I-message names YOUR feeling, says what happened, and asks for what you need — no blaming, no exploding. It's a communication power move."
          },
          {
            id: "health-u1-c2-a4",
            type: "dictation",
            modality: "writing",
            title: "Friendship Wisdom",
            prompt: "Describe two things a true friend does, and explain why respect matters in a friendship. Say your answer out loud or type it.",
            expectedKeywords: ["listen", "respect", "kind", "trust"],
            minWords: 10,
            modelAnswer: "A true friend listens to you and is kind even when you disagree. Respect matters because friends need to trust each other and feel safe being themselves."
          }
        ]
      },
      {
        id: "health-u1-c3",
        title: "Goal Setting and Growth Mindset",
        activities: [
          {
            id: "health-u1-c3-a1",
            type: "chant",
            modality: "audio",
            title: "Power of YET Chant",
            bpm: 102,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "I can't do it... YET, is what I say",
              "My brain grows stronger every day",
              "Mistakes are training, not the end",
              "Practice is power, level up again!"
            ],
            checkQuestion: {
              question: "What magic word turns \"I can't do it\" into a growth mindset?",
              options: ["Never", "Yet", "Whatever"],
              answer: 1
            }
          },
          {
            id: "health-u1-c3-a2",
            type: "fill",
            modality: "verbal",
            title: "Mindset Makeover",
            sentence: "A growth mindset says my brain gets stronger with ___. Instead of \"I can't do it,\" I say \"I can't do it ___.\"",
            answers: [
              { value: "practice", accept: ["practise", "practicing", "practising", "training", "effort"] },
              { value: "yet", accept: ["YET"] }
            ],
            hint: "Brains are like muscles — and the magic three-letter word is in the chant!"
          },
          {
            id: "health-u1-c3-a3",
            type: "story",
            modality: "story",
            title: "The Audition for Stellar Nine Junior",
            pages: [
              {
                text: "Mika dreamed of joining Stellar Nine Junior, the Academy's dance crew. But at tryouts, she fumbled the footwork and froze. Walking home, a gloomy voice in her head whispered, \"You're just not a dancer. Give up.\" That voice has a name: fixed mindset. It believes talent is something you either have or you don't."
              },
              {
                text: "Mika's older cousin, a trainee dancer, laughed kindly when Mika told her. \"Do you know how many times I failed auditions? Eleven! Every pro you admire was once a beginner who refused to quit.\" She helped Mika make a plan: a SMART goal. Not \"get better at dancing\" — too foggy! Instead: \"Practise the chorus choreography 15 minutes a day, five days a week, for six weeks, until the next tryout.\"",
                question: {
                  question: "What made Mika's new goal a SMART goal?",
                  options: [
                    "It was specific, measurable, and had a deadline",
                    "It was secret",
                    "It promised she would never fail again"
                  ],
                  answer: 0,
                  explain: "SMART goals are Specific, Measurable, Achievable, Relevant, and Time-based. \"15 minutes a day for six weeks\" beats \"get better\" every time!"
                }
              },
              {
                text: "Some days Mika's feet tangled. Some days her ADHD brain wanted to do anything BUT practise — so she made it fun, blasting the song and treating each run-through like a mini concert. Six weeks later, she nailed the chorus at tryouts. She didn't make the front row — yet. But she made the crew, and the gloomy voice got a lot quieter.",
                question: {
                  question: "What did Mika do when practising felt boring or hard?",
                  options: [
                    "She quit",
                    "She made it fun and kept her goal in sight",
                    "She blamed her shoes"
                  ],
                  answer: 1,
                  explain: "Making practice fun — music, games, mini challenges — is a real strategy that keeps your brain coming back. Progress loves a party!"
                }
              }
            ]
          },
          {
            id: "health-u1-c3-a4",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Growth or Fixed? Sort the Thoughts",
            instructions: "Sort each thought into the right cauldron: growth mindset or fixed mindset!",
            items: [
              { id: "i1", label: "\"What can I try differently next time?\"" },
              { id: "i2", label: "\"I'm just bad at science.\"" },
              { id: "i3", label: "\"Mistakes help my brain grow.\"" },
              { id: "i4", label: "\"She was born talented — I'll never catch up.\"" },
              { id: "i5", label: "\"I can't do this... YET.\"" },
              { id: "i6", label: "\"If it's not perfect right away, I quit.\"" }
            ],
            targets: [
              { id: "t1", label: "Growth mindset", accepts: ["i1", "i3", "i5"] },
              { id: "t2", label: "Fixed mindset", accepts: ["i2", "i4", "i6"] }
            ]
          }
        ]
      }
    ]
  },

  // ===========================================================
  // PE
  // ===========================================================
  {
    id: "pe-u1",
    subject: "pe",
    title: "Move Like a Hero",
    emoji: "🏃‍♀️",
    gradeLevel: 7,
    order: 1,
    description: "Discover why moving your body is a superpower for your brain — and turn K-pop choreo into your training montage.",
    albertaOutcome: "Alberta Physical Education 7: benefits of activity for body and mind, rhythmic movement and dance.",
    concepts: [
      {
        id: "pe-u1-c1",
        title: "Why Moving Your Body Helps Your Brain",
        activities: [
          {
            id: "pe-u1-c1-a1",
            type: "chant",
            modality: "audio",
            title: "Brain Boost Chant",
            bpm: 110,
            intro: "March or bounce to the beat while you chant! Lines repeat twice.",
            lines: [
              "Heart pumps blood to my brain when I move",
              "Focus gets sharper, I get in the groove",
              "Worry shrinks down when my body says go",
              "Exercise is brain fuel — now you know!"
            ],
            checkQuestion: {
              question: "What does exercise send more of to your brain?",
              options: ["Homework", "Blood and oxygen", "Glitter"],
              answer: 1
            }
          },
          {
            id: "pe-u1-c1-a2",
            type: "reading",
            modality: "verbal",
            title: "The Secret Power-Up",
            passage: [
              "Imagine a power-up that sharpens your focus, lifts your mood, and helps you remember what you learn. You don't need a potion — you just need to move! When you run, dance, or climb, your heart beats faster and pumps extra blood and oxygen to your brain. Scientists have found that kids often focus better in class right after being active.",
              "Movement also releases brain chemicals that work like tiny mood-boosting spells. They calm worry, melt grumpiness, and help you feel ready for anything. That is why a dance break or a quick walk can totally change a frustrating day. For brains that love to wiggle — like ADHD brains — movement breaks are extra powerful, like giving a restless dragon a chance to fly.",
              "How much is enough? Experts say kids should get about 60 minutes of heart-pumping activity every day. It doesn't have to be sports practice — dancing in your room, biking, playing tag with your cat, or climbing at the park all count. Your brain doesn't care if it looks cool. It just wants you to MOVE."
            ],
            questions: [
              {
                question: "Why does exercise help you focus?",
                options: [
                  "It pumps more blood and oxygen to your brain",
                  "It makes your shoes lighter",
                  "It puts your brain to sleep"
                ],
                answer: 0,
                explain: "More blood flow = more oxygen and fuel for your brain. That's why moving before homework can make it easier!"
              },
              {
                question: "How many minutes of heart-pumping activity should kids get each day?",
                options: ["About 5 minutes", "About 60 minutes", "About 10 hours"],
                answer: 1,
                explain: "About 60 minutes a day — and it can be split up into dance breaks, bike rides, and playground time.",
                detail: true
              }
            ]
          },
          {
            id: "pe-u1-c1-a3",
            type: "mc",
            modality: "story",
            title: "Power-Up Check",
            question: "You're stuck on hard homework and feeling frustrated. Based on brain science, what's a smart move?",
            options: [
              "Stare at the page harder for an hour",
              "Take a 5-minute dance or movement break, then come back",
              "Give up forever",
              "Hold your breath until the answer appears"
            ],
            answer: 1,
            explain: "A quick movement break sends fresh blood to your brain and shakes off frustration — then the homework often feels easier. It's not quitting; it's strategy!"
          },
          {
            id: "pe-u1-c1-a4",
            type: "match",
            modality: "visual",
            title: "Brain Power Match",
            instructions: "Match each movement fact to what it does for you!",
            pairs: [
              ["A quick dance break", "Sends fresh blood and oxygen to your brain"],
              ["60 minutes a day", "How much heart-pumping activity kids need"],
              ["Brain chemicals from exercise", "Boost your mood and calm worry"],
              ["Movement breaks", "Help wiggly brains focus better"],
              ["Playing tag or biking", "Counts as real exercise"]
            ]
          }
        ]
      },
      {
        id: "pe-u1-c2",
        title: "Dance and Rhythm Movement",
        activities: [
          {
            id: "pe-u1-c2-a1",
            type: "chant",
            modality: "audio",
            title: "Five-Six-Seven-Eight Chant",
            bpm: 112,
            intro: "Step side to side on the beat while you chant! Lines repeat twice.",
            lines: [
              "Five, six, seven, eight — dancers count to start",
              "Eight-count blocks are the choreo's heart",
              "Learn it slow, then bring the speed",
              "Muscle memory is all you need!"
            ],
            checkQuestion: {
              question: "How do dancers usually count their choreography?",
              options: ["In eight-counts", "In hundreds", "They never count"],
              answer: 0
            }
          },
          {
            id: "pe-u1-c2-a2",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Build the Practice Plan",
            instructions: "You're learning a new dance like an idol trainee! Put the practice steps in the right order zones.",
            items: [
              { id: "i1", label: "Warm up your body" },
              { id: "i2", label: "Watch the moves and mark them slowly" },
              { id: "i3", label: "Drill each eight-count with counts" },
              { id: "i4", label: "Run it full speed with the music" },
              { id: "i5", label: "Cool down and stretch" }
            ],
            targets: [
              { id: "t1", label: "First", accepts: ["i1"] },
              { id: "t2", label: "Second", accepts: ["i2"] },
              { id: "t3", label: "Third", accepts: ["i3"] },
              { id: "t4", label: "Fourth", accepts: ["i4"] },
              { id: "t5", label: "Last", accepts: ["i5"] }
            ]
          },
          {
            id: "pe-u1-c2-a3",
            type: "mc",
            modality: "verbal",
            title: "Is Dance Real Exercise?",
            question: "Your cousin says dancing K-pop choreography in your room \"doesn't count\" as exercise. What's the truth?",
            options: [
              "He's right — only running counts",
              "Dance is real exercise: it raises your heart rate and builds strength, balance, and coordination",
              "Exercise only counts outside",
              "Dancing only counts on a stage"
            ],
            answer: 1,
            explain: "Full-out dance practice gets your heart pounding and works your whole body — idol trainees dance for hours and are seriously strong athletes. Your room is a valid training studio!"
          },
          {
            id: "pe-u1-c2-a4",
            type: "dictation",
            modality: "writing",
            title: "Choreographer's Notes",
            prompt: "Explain how you would teach a friend one eight-count of a dance. What would you do first, and why does counting help? Say your answer out loud or type it.",
            expectedKeywords: ["count", "slow", "practice", "beat"],
            minWords: 10,
            modelAnswer: "First I would show the moves slowly while counting five six seven eight, because counting helps you match each move to the beat. Then we would practise it slowly many times before adding the music at full speed."
          }
        ]
      }
    ]
  },

  // ===========================================================
  // ARTS
  // ===========================================================
  {
    id: "arts-u1",
    subject: "arts",
    title: "Art & Music Magic",
    emoji: "🎨",
    gradeLevel: 7,
    order: 1,
    description: "Unlock the secret ingredients artists and musicians use — lines, shapes, colours, and beats!",
    albertaOutcome: "Alberta Fine Arts 7: elements of art (line, shape, colour); rhythm, beat, and note values in music.",
    concepts: [
      {
        id: "arts-u1-c1",
        title: "Elements of Art: Line, Shape, Colour",
        activities: [
          {
            id: "arts-u1-c1-a1",
            type: "chant",
            modality: "audio",
            title: "Elements of Art Chant",
            bpm: 100,
            intro: "Chant along with the beat! Lines repeat twice.",
            lines: [
              "Line is a path that a point goes on",
              "Shape is the space when the line is done",
              "Colour brings the feeling, warm or cool",
              "Line, shape, colour — the artist's tools!"
            ],
            checkQuestion: {
              question: "What do you get when a line closes up around a space?",
              options: ["A shape", "A sound", "A shadow"],
              answer: 0
            }
          },
          {
            id: "arts-u1-c1-a2",
            type: "match",
            modality: "visual",
            title: "Colour Mood Magic",
            instructions: "Match each colour idea to its meaning — like choosing the lighting for a concert stage!",
            pairs: [
              ["Red, orange, yellow", "Warm colours — energy, fire, excitement"],
              ["Blue, green, purple", "Cool colours — calm, water, mystery"],
              ["Red, yellow, blue", "Primary colours — can't be mixed from others"],
              ["Orange, green, purple", "Secondary colours — made by mixing two primaries"],
              ["Red + blue mixed", "Makes purple"],
              ["Yellow + blue mixed", "Makes green"]
            ]
          },
          {
            id: "arts-u1-c1-a3",
            type: "dragdrop",
            modality: "kinesthetic",
            title: "Sort the Sketchbook",
            instructions: "The dragon art teacher dropped her examples! Sort each one under the right element of art.",
            items: [
              { id: "i1", label: "A zigzag bolt of lightning" },
              { id: "i2", label: "A triangle on a wizard's flag" },
              { id: "i3", label: "A calm wash of cool blue" },
              { id: "i4", label: "A swirling curved path of ink" },
              { id: "i5", label: "A circle moon in the sky" },
              { id: "i6", label: "Fiery warm orange light" }
            ],
            targets: [
              { id: "t1", label: "Line", accepts: ["i1", "i4"] },
              { id: "t2", label: "Shape", accepts: ["i2", "i5"] },
              { id: "t3", label: "Colour", accepts: ["i3", "i6"] }
            ]
          },
          {
            id: "arts-u1-c1-a4",
            type: "mc",
            modality: "verbal",
            title: "Design the Album Cover",
            question: "You're designing an album cover for the idol group Stellar Nine. You want it to feel calm, dreamy, and mysterious. Which colours fit best?",
            options: [
              "Bright red and hot orange",
              "Cool blues and soft purples",
              "Neon yellow everywhere",
              "Only black squares"
            ],
            answer: 1,
            explain: "Cool colours like blue and purple give calm, dreamy, mysterious vibes. Warm reds and oranges would scream energy and fire instead — great for a dance track, not a dreamy ballad!"
          }
        ]
      },
      {
        id: "arts-u1-c2",
        title: "Rhythm and Beat in Music",
        activities: [
          {
            id: "arts-u1-c2-a1",
            type: "chant",
            modality: "audio",
            title: "Note Value Chant",
            bpm: 96,
            intro: "Clap the beat while you chant! Lines repeat twice.",
            lines: [
              "Whole note holds for four full beats",
              "Half note holds for two — so sweet",
              "Quarter note marches one by one",
              "Eighth notes run-run, double the fun!"
            ],
            checkQuestion: {
              question: "How many beats does a whole note get?",
              options: ["One", "Two", "Four"],
              answer: 2
            }
          },
          {
            id: "arts-u1-c2-a2",
            type: "fill",
            modality: "verbal",
            title: "The Beat Keeper's Riddle",
            sentence: "The steady pulse you clap along to is called the ___. A quarter note lasts for ___ beat, and a half note lasts for two.",
            answers: [
              { value: "beat", accept: ["pulse", "beet"] },
              { value: "one", accept: ["1"] }
            ],
            hint: "It's what your foot taps at a concert — and a QUARTER note marches one by one."
          },
          {
            id: "arts-u1-c2-a3",
            type: "match",
            modality: "visual",
            title: "Note Match Concert",
            instructions: "Match each note to how many beats it holds — like matching dancers to their counts!",
            pairs: [
              ["Whole note", "4 beats"],
              ["Half note", "2 beats"],
              ["Quarter note", "1 beat"],
              ["Eighth note", "Half a beat"],
              ["Two eighth notes together", "1 beat"]
            ]
          },
          {
            id: "arts-u1-c2-a4",
            type: "mc",
            modality: "story",
            title: "Count the Measure",
            question: "The drummer for Stellar Nine writes a song with 4 beats in every measure. Which note choice fills exactly ONE measure?",
            options: [
              "One whole note",
              "One quarter note only",
              "Three half notes",
              "One eighth note only"
            ],
            answer: 0,
            explain: "A whole note = 4 beats, which fills the whole 4-beat measure perfectly. Three half notes would be 6 beats — too many! That's why it's called a WHOLE note."
          }
        ]
      }
    ]
  }
];
