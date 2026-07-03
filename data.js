const EPISODES = [
  {
    "id": "S01E01",
    "season": 1,
    "episode": 1,
    "title": "Slumber Party Panic",
    "status": "Required",
    "reason": "A great intro episode for three of the five main characters: Finn |  Jake |  and Princess Bubblegum."
  },
  {
    "id": "S01E02",
    "season": 1,
    "episode": 2,
    "title": "Trouble in Lumpy Space",
    "status": "Recommended",
    "reason": "Introduces LSP (episode out of order). Great characterization for Finn |  Jake |  and their friendship."
  },
  {
    "id": "S01E03",
    "season": 1,
    "episode": 3,
    "title": "Prisoners of Love",
    "status": "Required",
    "reason": "Introduces Ice King and his obsession (episode out of order)."
  },
  {
    "id": "S01E04",
    "season": 1,
    "episode": 4,
    "title": "Tree Trunks",
    "status": "Recommended",
    "reason": "Introduces Tree Trunks; setting up a character plotline that returns in later episodes."
  },
  {
    "id": "S01E05",
    "season": 1,
    "episode": 5,
    "title": "The Enchiridion",
    "status": "Required",
    "reason": "A good intro to the series |  plus introduces the important Enchiridion and Finn's hero alignment."
  },
  {
    "id": "S01E06",
    "season": 1,
    "episode": 6,
    "title": "The Jiggler",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S01E07",
    "season": 1,
    "episode": 7,
    "title": "Ricardio the Heart Guy",
    "status": "Recommended",
    "reason": "Finn and PB development; starts Finn's crush on PB and sets up a returning plot with Ricardio."
  },
  {
    "id": "S01E08",
    "season": 1,
    "episode": 8,
    "title": "Business Time",
    "status": "Filler",
    "reason": "First mention of Ooo being post-apocalyptic."
  },
  {
    "id": "S01E09",
    "season": 1,
    "episode": 9,
    "title": "My Two Favorite People",
    "status": "Required",
    "reason": "Intros the Jake and Lady Rainicorn plotline and develops their relationships."
  },
  {
    "id": "S01E10",
    "season": 1,
    "episode": 10,
    "title": "Memories of Boom Boom Mountain",
    "status": "Required",
    "reason": "Important backstory looking at how Finn was adopted into Jake's family."
  },
  {
    "id": "S01E11",
    "season": 1,
    "episode": 11,
    "title": "Wizard",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S01E12",
    "season": 1,
    "episode": 12,
    "title": "Evicted!",
    "status": "Required",
    "reason": "Introduces Marceline the Vampire Queen."
  },
  {
    "id": "S01E13",
    "season": 1,
    "episode": 13,
    "title": "City of Thieves",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S01E14",
    "season": 1,
    "episode": 14,
    "title": "The Witch's Garden",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S01E15",
    "season": 1,
    "episode": 15,
    "title": "What is Life?",
    "status": "Recommended",
    "reason": "Introduces NEPTR |  as well as great Ice King characterization."
  },
  {
    "id": "S01E16",
    "season": 1,
    "episode": 16,
    "title": "Ocean of Fear",
    "status": "Required",
    "reason": "Introduces Finn's phobia of the ocean |  which is important for character development and backstory."
  },
  {
    "id": "S01E17",
    "season": 1,
    "episode": 17,
    "title": "Wedding Bells Thaw",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S01E18",
    "season": 1,
    "episode": 18,
    "title": "Dungeon",
    "status": "Recommended",
    "reason": "Great characterization of Finn and Jake."
  },
  {
    "id": "S01E19",
    "season": 1,
    "episode": 19,
    "title": "The Duke",
    "status": "Filler",
    "reason": "Filler episode introducing the Duke of Nuts."
  },
  {
    "id": "S01E20",
    "season": 1,
    "episode": 20,
    "title": "Freak City",
    "status": "Required",
    "reason": "Introduces Magic Man |  an important supporting character."
  },
  {
    "id": "S01E21",
    "season": 1,
    "episode": 21,
    "title": "Donny",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S01E22",
    "season": 1,
    "episode": 22,
    "title": "Henchman",
    "status": "Required",
    "reason": "Establishes Finn and Marceline as friends."
  },
  {
    "id": "S01E23",
    "season": 1,
    "episode": 23,
    "title": "Rainy Day Daydream",
    "status": "Filler",
    "reason": "Good standalone episode to show someone who has never seen the show before."
  },
  {
    "id": "S01E24",
    "season": 1,
    "episode": 24,
    "title": "What Have You Done?",
    "status": "Recommended",
    "reason": "Ice King's desire to have friends and his delusion of friendship; highlights Finn's righteousness."
  },
  {
    "id": "S01E25",
    "season": 1,
    "episode": 25,
    "title": "His Hero",
    "status": "Required",
    "reason": "Introduces the Lich and Billy."
  },
  {
    "id": "S01E26",
    "season": 1,
    "episode": 26,
    "title": "Gut Grinder",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S02E01",
    "season": 2,
    "episode": 1,
    "title": "It Came from the Nightosphere",
    "status": "Required",
    "reason": "Significant to Marceline's personal plotline |  with Gunter foreshadowing."
  },
  {
    "id": "S02E02",
    "season": 2,
    "episode": 2,
    "title": "The Eyes",
    "status": "Filler",
    "reason": "Ice King development."
  },
  {
    "id": "S02E03",
    "season": 2,
    "episode": 3,
    "title": "Loyalty to the King",
    "status": "Recommended",
    "reason": "Great Ice King characterization."
  },
  {
    "id": "S02E04",
    "season": 2,
    "episode": 4,
    "title": "Blood Under the Skin",
    "status": "Recommended",
    "reason": "Finn armor quest; highly humorous episode."
  },
  {
    "id": "S02E05",
    "season": 2,
    "episode": 5,
    "title": "Storytelling",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S02E06",
    "season": 2,
    "episode": 6,
    "title": "Slow Love",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S02E07",
    "season": 2,
    "episode": 7,
    "title": "Power Animal",
    "status": "Recommended",
    "reason": "Great Jake characterization."
  },
  {
    "id": "S02E08",
    "season": 2,
    "episode": 8,
    "title": "Crystals Have Power",
    "status": "Recommended",
    "reason": "Follow up episode to Tree Trunks."
  },
  {
    "id": "S02E09",
    "season": 2,
    "episode": 9,
    "title": "The Other Tarts",
    "status": "Recommended",
    "reason": "Introduces Princess Bubblegum's insensitive micromanaging tendencies."
  },
  {
    "id": "S02E10",
    "season": 2,
    "episode": 10,
    "title": "To Cut a Woman's Hair",
    "status": "Required",
    "reason": "Finn development; furthers his crush on PB in an important way."
  },
  {
    "id": "S02E11",
    "season": 2,
    "episode": 11,
    "title": "The Chamber of Frozen Blades",
    "status": "Required",
    "reason": "Ice King and Ninja-style investigation."
  },
  {
    "id": "S02E12",
    "season": 2,
    "episode": 12,
    "title": "Her Parents",
    "status": "Required",
    "reason": "Continuation of Jake and Lady Rainicorn storyline."
  },
  {
    "id": "S02E13",
    "season": 2,
    "episode": 13,
    "title": "The Pods",
    "status": "Recommended",
    "reason": "Clever standalone episode."
  },
  {
    "id": "S02E14",
    "season": 2,
    "episode": 14,
    "title": "The Silent King",
    "status": "Recommended",
    "reason": "Introduces details that set up a future episode."
  },
  {
    "id": "S02E15",
    "season": 2,
    "episode": 15,
    "title": "The Real You",
    "status": "Required",
    "reason": "Finn tries to look smart for PB; introduces the wormhole."
  },
  {
    "id": "S02E16",
    "season": 2,
    "episode": 16,
    "title": "Guardians of Sunshine",
    "status": "Recommended",
    "reason": "Unique episode involving a retro video game art style change."
  },
  {
    "id": "S02E17",
    "season": 2,
    "episode": 17,
    "title": "Death in Bloom",
    "status": "Required",
    "reason": "Separates the Nightosphere from the Dead Worlds; introduces Peppermint Butler's dark magic abilities."
  },
  {
    "id": "S02E18",
    "season": 2,
    "episode": 18,
    "title": "Susan Strong",
    "status": "Required",
    "reason": "Significant for Susan's possible humanity; Susan becomes an important recurring character."
  },
  {
    "id": "S02E19",
    "season": 2,
    "episode": 19,
    "title": "Mystery Train",
    "status": "Recommended",
    "reason": "Marks Finn's birthday and aging."
  },
  {
    "id": "S02E20",
    "season": 2,
    "episode": 20,
    "title": "Go With Me",
    "status": "Required",
    "reason": "Important character dynamics between Finn |  Marceline |  and PB."
  },
  {
    "id": "S02E21",
    "season": 2,
    "episode": 21,
    "title": "Belly of the Beast",
    "status": "Recommended",
    "reason": "Finn and Jake try to save giant teddy bears inside a monster."
  },
  {
    "id": "S02E22",
    "season": 2,
    "episode": 22,
    "title": "The Limit",
    "status": "Required",
    "reason": "Jake character development; introduces the Ancient Sleeping Magi of Life Giving (APTWE)."
  },
  {
    "id": "S02E23",
    "season": 2,
    "episode": 23,
    "title": "Video Makers",
    "status": "Required",
    "reason": "Great characterization for Finn and Jake."
  },
  {
    "id": "S02E24",
    "season": 2,
    "episode": 24,
    "title": "Mortal Folly",
    "status": "Required",
    "reason": "Lich plotline; introduces the Lich as the primary antagonist."
  },
  {
    "id": "S02E25",
    "season": 2,
    "episode": 25,
    "title": "Mortal Recoil",
    "status": "Required",
    "reason": "Lich plotline; direct continuation of Mortal Folly."
  },
  {
    "id": "S02E26",
    "season": 2,
    "episode": 26,
    "title": "Heat Signature",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S03E01",
    "season": 3,
    "episode": 1,
    "title": "Conquest of Cuteness",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S03E02",
    "season": 3,
    "episode": 2,
    "title": "Morituri Te Salutamus",
    "status": "Recommended",
    "reason": "Great characterization of Finn and Jake's friendship."
  },
  {
    "id": "S03E03",
    "season": 3,
    "episode": 3,
    "title": "Memory of Memory",
    "status": "Required",
    "reason": "Introduces Hambo and reveals Marceline's backstory."
  },
  {
    "id": "S03E04",
    "season": 3,
    "episode": 4,
    "title": "Hitman",
    "status": "Recommended",
    "reason": "Great Ice King episode."
  },
  {
    "id": "S03E05",
    "season": 3,
    "episode": 5,
    "title": "Too Young",
    "status": "Required",
    "reason": "PB background |  resolves the Season 2 finale |  and introduces the Lemongrab plot."
  },
  {
    "id": "S03E06",
    "season": 3,
    "episode": 6,
    "title": "The Monster",
    "status": "Recommended",
    "reason": "Establishes LSP as a homeless runaway."
  },
  {
    "id": "S03E07",
    "season": 3,
    "episode": 7,
    "title": "Still",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S03E08",
    "season": 3,
    "episode": 8,
    "title": "Wizard Battle",
    "status": "Required",
    "reason": "Introduces wizard characters and factions; Finn and PB development."
  },
  {
    "id": "S03E09",
    "season": 3,
    "episode": 9,
    "title": "Fionna and Cake",
    "status": "Recommended",
    "reason": "Fan favorite genderswap episode reflecting Ice King's fanfiction."
  },
  {
    "id": "S03E10",
    "season": 3,
    "episode": 10,
    "title": "What Was Missing",
    "status": "Required",
    "reason": "Important characterization and musical interaction between characters."
  },
  {
    "id": "S03E11",
    "season": 3,
    "episode": 11,
    "title": "Apple Thief",
    "status": "Recommended",
    "reason": "Begins Tree Trunks and Mr. Pig's storyline."
  },
  {
    "id": "S03E12",
    "season": 3,
    "episode": 12,
    "title": "The Creeps",
    "status": "Required",
    "reason": "Hints to a future episode; features psychological mystery and foreshadowing."
  },
  {
    "id": "S03E13",
    "season": 3,
    "episode": 13,
    "title": "From Bad to Worse",
    "status": "Recommended",
    "reason": "Continues the zombie storyline from S1E1."
  },
  {
    "id": "S03E14",
    "season": 3,
    "episode": 14,
    "title": "Beautopia",
    "status": "Required",
    "reason": "Continues Susan Strong's narrative."
  },
  {
    "id": "S03E15",
    "season": 3,
    "episode": 15,
    "title": "No One Can Hear You",
    "status": "Recommended",
    "reason": "Highly surreal and disturbing episode."
  },
  {
    "id": "S03E16",
    "season": 3,
    "episode": 16,
    "title": "Jake vs Me-Mow",
    "status": "Recommended",
    "reason": "Introduces Me-Mow; fan-created character."
  },
  {
    "id": "S03E17",
    "season": 3,
    "episode": 17,
    "title": "Thank You",
    "status": "Required",
    "reason": "Heartwarming story of a Snow Golem and a Fire Wolf; highly acclaimed."
  },
  {
    "id": "S03E18",
    "season": 3,
    "episode": 18,
    "title": "The New Frontier",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S03E19",
    "season": 3,
    "episode": 19,
    "title": "Holly Jolly Secrets 1",
    "status": "Required",
    "reason": "Ice King and Mushroom War plot; essential Simon Petrikov backstory."
  },
  {
    "id": "S03E20",
    "season": 3,
    "episode": 20,
    "title": "Holly Jolly Secrets 2",
    "status": "Required",
    "reason": "Ice King and Mushroom War plot; part two of Simon's backstory."
  },
  {
    "id": "S03E21",
    "season": 3,
    "episode": 21,
    "title": "Marceline's Closet",
    "status": "Recommended",
    "reason": "Great Marceline characterization."
  },
  {
    "id": "S03E22",
    "season": 3,
    "episode": 22,
    "title": "Paper Pete",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S03E23",
    "season": 3,
    "episode": 23,
    "title": "Another Way",
    "status": "Recommended",
    "reason": "Great Finn characterization; chaotic and humorous."
  },
  {
    "id": "S03E24",
    "season": 3,
    "episode": 24,
    "title": "Ghost Princess",
    "status": "Recommended",
    "reason": "Resolves Ghost Princess's storyline."
  },
  {
    "id": "S03E25",
    "season": 3,
    "episode": 25,
    "title": "Dad's Dungeon",
    "status": "Required",
    "reason": "Finn and Jake family background and trial."
  },
  {
    "id": "S03E26",
    "season": 3,
    "episode": 26,
    "title": "Incendium Pt.1",
    "status": "Required",
    "reason": "Flame Princess plot introduction."
  },
  {
    "id": "S04E01",
    "season": 4,
    "episode": 1,
    "title": "Hot to the Touch",
    "status": "Required",
    "reason": "Flame Princess subplot; follow-up to the season 3 finale."
  },
  {
    "id": "S04E02",
    "season": 4,
    "episode": 2,
    "title": "Five Short Graybles",
    "status": "Recommended",
    "reason": "Introduces the Graybles format; features the exploded map of Earth in the intro."
  },
  {
    "id": "S04E03",
    "season": 4,
    "episode": 3,
    "title": "Web Weirdos",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S04E04",
    "season": 4,
    "episode": 4,
    "title": "Dream of Love",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S04E05",
    "season": 4,
    "episode": 5,
    "title": "Return to the Nightosphere",
    "status": "Required",
    "reason": "Marceline background and exploration of the Nightosphere."
  },
  {
    "id": "S04E06",
    "season": 4,
    "episode": 6,
    "title": "Daddy's Little Monster",
    "status": "Required",
    "reason": "Marceline background; follow-up to Return to the Nightosphere."
  },
  {
    "id": "S04E07",
    "season": 4,
    "episode": 7,
    "title": "In Your Footsteps",
    "status": "Filler",
    "reason": "Mainly filler |  but critical ending showing the Enchiridion falling into the Lich's hands."
  },
  {
    "id": "S04E08",
    "season": 4,
    "episode": 8,
    "title": "Hug Wolf",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S04E09",
    "season": 4,
    "episode": 9,
    "title": "Princess Monster Wife",
    "status": "Recommended",
    "reason": "Fabulous Ice King story with a tragic ending."
  },
  {
    "id": "S04E10",
    "season": 4,
    "episode": 10,
    "title": "Goliad",
    "status": "Required",
    "reason": "Finn and PB character development; introduces PB's clone/successor Goliad."
  },
  {
    "id": "S04E11",
    "season": 4,
    "episode": 11,
    "title": "Beyond this Earthly Realm",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S04E12",
    "season": 4,
    "episode": 12,
    "title": "Gotcha!",
    "status": "Recommended",
    "reason": "LSP focus episode."
  },
  {
    "id": "S04E13",
    "season": 4,
    "episode": 13,
    "title": "Princess Cookies",
    "status": "Recommended",
    "reason": "Great Jake characterization and emotional weight."
  },
  {
    "id": "S04E14",
    "season": 4,
    "episode": 14,
    "title": "Card Wars",
    "status": "Recommended",
    "reason": "Fun episode with Finn and Jake development; establishes the Card Wars game."
  },
  {
    "id": "S04E15",
    "season": 4,
    "episode": 15,
    "title": "Sons of Mars",
    "status": "Required",
    "reason": "Introduces Grob Gob Glob Grod and Mars lore."
  },
  {
    "id": "S04E16",
    "season": 4,
    "episode": 16,
    "title": "Burning Low",
    "status": "Required",
    "reason": "Flame Princess plot and relationship development."
  },
  {
    "id": "S04E17",
    "season": 4,
    "episode": 17,
    "title": "BMO Noire",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S04E18",
    "season": 4,
    "episode": 18,
    "title": "King Worm",
    "status": "Recommended",
    "reason": "Psychedelic dream episode hinting at future events."
  },
  {
    "id": "S04E19",
    "season": 4,
    "episode": 19,
    "title": "Lady & Peebles",
    "status": "Required",
    "reason": "PB and Lady Rainicorn development; major reveal regarding Lady and Jake."
  },
  {
    "id": "S04E20",
    "season": 4,
    "episode": 20,
    "title": "You Made Me",
    "status": "Required",
    "reason": "Lemongrab plot development; begins his dark arc."
  },
  {
    "id": "S04E21",
    "season": 4,
    "episode": 21,
    "title": "Who Would Win",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S04E22",
    "season": 4,
    "episode": 22,
    "title": "Ignition Point",
    "status": "Recommended",
    "reason": "Flame Princess and Flame Kingdom political subplot."
  },
  {
    "id": "S04E23",
    "season": 4,
    "episode": 23,
    "title": "The Hard Easy",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S04E24",
    "season": 4,
    "episode": 24,
    "title": "Reign of Gunters",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S04E25",
    "season": 4,
    "episode": 25,
    "title": "I Remember You",
    "status": "Required",
    "reason": "Marceline and Ice King plot; crucial backstory for Simon and Marcy."
  },
  {
    "id": "S04E26",
    "season": 4,
    "episode": 26,
    "title": "The Lich Pt.1",
    "status": "Required",
    "reason": "Lich plotline; major season cliffhanger."
  },
  {
    "id": "S05E01",
    "season": 5,
    "episode": 1,
    "title": "Finn The Human",
    "status": "Required",
    "reason": "Lich plot and Farmworld timeline."
  },
  {
    "id": "S05E02",
    "season": 5,
    "episode": 2,
    "title": "Jake The Dog",
    "status": "Required",
    "reason": "Lich plot and Farmworld resolution."
  },
  {
    "id": "S05E03",
    "season": 5,
    "episode": 3,
    "title": "Five More Short Graybles",
    "status": "Recommended",
    "reason": "More glimpses into the far future of Ooo."
  },
  {
    "id": "S05E04",
    "season": 5,
    "episode": 4,
    "title": "Up a Tree",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S05E05",
    "season": 5,
    "episode": 5,
    "title": "All the Little People",
    "status": "Recommended",
    "reason": "Disturbing and memorable episode focusing on control."
  },
  {
    "id": "S05E06",
    "season": 5,
    "episode": 6,
    "title": "Jake the Dad",
    "status": "Required",
    "reason": "Jake and Lady Rainicorn plot; Jake adjusts to parenthood."
  },
  {
    "id": "S05E07",
    "season": 5,
    "episode": 7,
    "title": "Davey",
    "status": "Recommended",
    "reason": "Great Finn characterization as he hides his identity."
  },
  {
    "id": "S05E08",
    "season": 5,
    "episode": 8,
    "title": "Mystery Dungeon",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S05E09",
    "season": 5,
    "episode": 9,
    "title": "All Your Fault",
    "status": "Required",
    "reason": "Lemongrab plot progression."
  },
  {
    "id": "S05E10",
    "season": 5,
    "episode": 10,
    "title": "Little Dude",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S05E11",
    "season": 5,
    "episode": 11,
    "title": "Bad Little Boy",
    "status": "Recommended",
    "reason": "Fionna and Cake subplot; highlights Marceline and Ice King's dynamic."
  },
  {
    "id": "S05E12",
    "season": 5,
    "episode": 12,
    "title": "Vault of Bones",
    "status": "Required",
    "reason": "Flame Princess plot and dungeon crawling."
  },
  {
    "id": "S05E13",
    "season": 5,
    "episode": 13,
    "title": "The Great Birdman",
    "status": "Recommended",
    "reason": "Return of the Spanking Goblin King."
  },
  {
    "id": "S05E14",
    "season": 5,
    "episode": 14,
    "title": "Simon and Marcy",
    "status": "Required",
    "reason": "Simon and Marcy backstory post-Mushroom War."
  },
  {
    "id": "S05E15",
    "season": 5,
    "episode": 15,
    "title": "A Glitch is a Glitch",
    "status": "Recommended",
    "reason": "Unique CGI art-style episode."
  },
  {
    "id": "S05E16",
    "season": 5,
    "episode": 16,
    "title": "Puhoy",
    "status": "Required",
    "reason": "Flame Princess plot offshoot; pillow world adventure featuring the first appearance of GOLB."
  },
  {
    "id": "S05E17",
    "season": 5,
    "episode": 17,
    "title": "BMO Lost",
    "status": "Recommended",
    "reason": "Great BMO character development."
  },
  {
    "id": "S05E18",
    "season": 5,
    "episode": 18,
    "title": "Princess Potluck",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S05E19",
    "season": 5,
    "episode": 19,
    "title": "James Baxter the Horse",
    "status": "Recommended",
    "reason": "Introduces James Baxter; features unique guest animation."
  },
  {
    "id": "S05E20",
    "season": 5,
    "episode": 20,
    "title": "Shh!",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S05E21",
    "season": 5,
    "episode": 21,
    "title": "The Suitor",
    "status": "Required",
    "reason": "PB character development and Candy Kingdom dynamics."
  },
  {
    "id": "S05E22",
    "season": 5,
    "episode": 22,
    "title": "The Party's Over",
    "status": "Recommended",
    "reason": "Great Ice King character focus."
  },
  {
    "id": "S05E23",
    "season": 5,
    "episode": 23,
    "title": "One Last Job",
    "status": "Required",
    "reason": "Explores Jake's criminal past and his relationship with his kids."
  },
  {
    "id": "S05E24",
    "season": 5,
    "episode": 24,
    "title": "Another Five More Short Graybles",
    "status": "Recommended",
    "reason": "Graybles format; contains subtle foreshadowing elements."
  },
  {
    "id": "S05E25",
    "season": 5,
    "episode": 25,
    "title": "Candy Streets",
    "status": "Recommended",
    "reason": "Humorous detective-themed episode."
  },
  {
    "id": "S05E26",
    "season": 5,
    "episode": 26,
    "title": "Wizards Only",
    "status": "Fools",
    "reason": "Recommended\" |  \"PB's stance on magic vs. science."
  },
  {
    "id": "S05E27",
    "season": 5,
    "episode": 27,
    "title": "Jake Suit",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S05E28",
    "season": 5,
    "episode": 28,
    "title": "Be More",
    "status": "Required",
    "reason": "BMO and MO factory backstory."
  },
  {
    "id": "S05E29",
    "season": 5,
    "episode": 29,
    "title": "Sky Witch",
    "status": "Required",
    "reason": "Introduces Maja the Sky Witch; PB and Marceline relationship development."
  },
  {
    "id": "S05E30",
    "season": 5,
    "episode": 30,
    "title": "Frost & Fire",
    "status": "Required",
    "reason": "Flame Princess plot; major turning point in Finn's relationship."
  },
  {
    "id": "S05E31",
    "season": 5,
    "episode": 31,
    "title": "Too Old",
    "status": "Required",
    "reason": "Finn moves on from PB; advances the Lemongrab plot and introduces Lemonhope."
  },
  {
    "id": "S05E32",
    "season": 5,
    "episode": 32,
    "title": "Earth and Water",
    "status": "Required",
    "reason": "Flame Princess plot; resolves the Flame Kingdom leadership transition."
  },
  {
    "id": "S05E33",
    "season": 5,
    "episode": 33,
    "title": "Time Sandwich",
    "status": "Recommended",
    "reason": "Fun multi-character ensemble episode."
  },
  {
    "id": "S05E34",
    "season": 5,
    "episode": 34,
    "title": "The Vault",
    "status": "Required",
    "reason": "Explores Shoko |  PB's past |  and Finn's previous incarnation."
  },
  {
    "id": "S05E35",
    "season": 5,
    "episode": 35,
    "title": "Love Games",
    "status": "Recommended",
    "reason": "Finn's post-breakup depression."
  },
  {
    "id": "S05E36",
    "season": 5,
    "episode": 36,
    "title": "Dungeon Train",
    "status": "Recommended",
    "reason": "Finn's coping mechanisms via endless grinding."
  },
  {
    "id": "S05E37",
    "season": 5,
    "episode": 37,
    "title": "Box Prince",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S05E38",
    "season": 5,
    "episode": 38,
    "title": "Red Starved",
    "status": "Recommended",
    "reason": "Insight into Marceline and PB's relationship; reveals Finn's red-green colorblindness."
  },
  {
    "id": "S05E39",
    "season": 5,
    "episode": 39,
    "title": "We Fixed a Truck",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S05E40",
    "season": 5,
    "episode": 40,
    "title": "Play Date",
    "status": "Required",
    "reason": "Finn character development; introduces the friendship of Ice King and Life Giving Magus."
  },
  {
    "id": "S05E41",
    "season": 5,
    "episode": 41,
    "title": "The Pit",
    "status": "Required",
    "reason": "Finn character development; continues the rescue of Jake."
  },
  {
    "id": "S05E42",
    "season": 5,
    "episode": 42,
    "title": "James",
    "status": "Recommended",
    "reason": "Examines Princess Bubblegum's cold moral pragmatism."
  },
  {
    "id": "S05E43",
    "season": 5,
    "episode": 43,
    "title": "Root Beer Guy",
    "status": "Required",
    "reason": "Fleshes out Candy Kingdom life; introduces Root Beer Guy as a character."
  },
  {
    "id": "S05E44",
    "season": 5,
    "episode": 44,
    "title": "Apple Wedding",
    "status": "Required",
    "reason": "Introduces the King of Ooo; Tree Trunks and Mr. Pig's wedding."
  },
  {
    "id": "S05E45",
    "season": 5,
    "episode": 45,
    "title": "Blade of Grass",
    "status": "Required",
    "reason": "Finn character development; introduces the Grass Sword."
  },
  {
    "id": "S05E46",
    "season": 5,
    "episode": 46,
    "title": "Rattleballs",
    "status": "Required",
    "reason": "Finn character development; explores PB's history with the early Candy Kingdom protectors."
  },
  {
    "id": "S05E47",
    "season": 5,
    "episode": 47,
    "title": "The Red Throne",
    "status": "Required",
    "reason": "Flame Princess plot; Flame King tries to retake the throne."
  },
  {
    "id": "S05E48",
    "season": 5,
    "episode": 48,
    "title": "Betty",
    "status": "Required",
    "reason": "Ice King plot; introduces Simon's fiancee Betty into the present day."
  },
  {
    "id": "S05E49",
    "season": 5,
    "episode": 49,
    "title": "Bad Timing",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S05E50",
    "season": 5,
    "episode": 50,
    "title": "Lemonhope Pt.1",
    "status": "Required",
    "reason": "Part one of Lemonhope's destiny and quest for freedom."
  },
  {
    "id": "S05E51",
    "season": 5,
    "episode": 51,
    "title": "Lemonhope Pt.2",
    "status": "Required",
    "reason": "Part two of Lemonhope's story and the resolution of the Lemon Kingdom."
  },
  {
    "id": "S05E52",
    "season": 5,
    "episode": 52,
    "title": "Billy's Bucket List",
    "status": "Required",
    "reason": "Introduces the plot regarding Finn's biological father."
  },
  {
    "id": "S06E01",
    "season": 6,
    "episode": 1,
    "title": "Wake Up",
    "status": "Required",
    "reason": "Finn's Dad plot; Prismo's plan."
  },
  {
    "id": "S06E02",
    "season": 6,
    "episode": 2,
    "title": "Escape from the Citadel",
    "status": "Required",
    "reason": "Finn's Dad plot; major status-quo shift for Finn's arm."
  },
  {
    "id": "S06E03",
    "season": 6,
    "episode": 3,
    "title": "James II",
    "status": "Recommended",
    "reason": "Sequel to James."
  },
  {
    "id": "S06E04",
    "season": 6,
    "episode": 4,
    "title": "The Tower",
    "status": "Required",
    "reason": "Finn character development; dealing with the loss of his arm."
  },
  {
    "id": "S06E05",
    "season": 6,
    "episode": 5,
    "title": "Sad Face",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S06E06",
    "season": 6,
    "episode": 6,
    "title": "Breezy",
    "status": "Required",
    "reason": "Finn character development; regeneration of his arm and emotional recovery."
  },
  {
    "id": "S06E07",
    "season": 6,
    "episode": 7,
    "title": "Food Chain",
    "status": "Filler",
    "reason": "A highly controversial non-canonical guest-animated episode."
  },
  {
    "id": "S06E08",
    "season": 6,
    "episode": 8,
    "title": "Furniture & Meat",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S06E09",
    "season": 6,
    "episode": 9,
    "title": "The Prince Who Wanted Everything",
    "status": "Recommended",
    "reason": "LSP genderswap fanfiction."
  },
  {
    "id": "S06E10",
    "season": 6,
    "episode": 10,
    "title": "Something Big",
    "status": "Required",
    "reason": "Maja and APTWE development; ancient conflict in the Candy Kingdom."
  },
  {
    "id": "S06E11",
    "season": 6,
    "episode": 11,
    "title": "Little Brother",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S06E12",
    "season": 6,
    "episode": 12,
    "title": "Ocarina",
    "status": "Required",
    "reason": "Focuses on Jake's son Kim Kil Whan purchasing the Treehouse."
  },
  {
    "id": "S06E13",
    "season": 6,
    "episode": 13,
    "title": "Thanks for the Crabapples",
    "status": "Giuseppe",
    "reason": "Filler\" |  \"Filler episode."
  },
  {
    "id": "S06E14",
    "season": 6,
    "episode": 14,
    "title": "Princess Day",
    "status": "Recommended",
    "reason": "Marceline and LSP team up."
  },
  {
    "id": "S06E15",
    "season": 6,
    "episode": 15,
    "title": "Nemesis",
    "status": "Recommended",
    "reason": "Introduces Peace Master; Peppermint Butler rivalry."
  },
  {
    "id": "S06E16",
    "season": 6,
    "episode": 16,
    "title": "Joshua & Margaret Investigations",
    "status": "Required",
    "reason": "Jake's birth backstory and parents' investigation days."
  },
  {
    "id": "S06E17",
    "season": 6,
    "episode": 17,
    "title": "Ghost Fly",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S06E18",
    "season": 6,
    "episode": 18,
    "title": "Everything's Jake",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S06E19",
    "season": 6,
    "episode": 19,
    "title": "Is That You?",
    "status": "Required",
    "reason": "Prismo plot; resurrection of Prismo and origin of the Finn Sword."
  },
  {
    "id": "S06E20",
    "season": 6,
    "episode": 20,
    "title": "Jake the Brick",
    "status": "Recommended",
    "reason": "Critically acclaimed |  quiet episode focusing on Jake being a brick."
  },
  {
    "id": "S06E21",
    "season": 6,
    "episode": 21,
    "title": "Dentist",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S06E22",
    "season": 6,
    "episode": 22,
    "title": "The Cooler",
    "status": "Required",
    "reason": "Flame Princess and PB plot; reveals PB's surveillance network."
  },
  {
    "id": "S06E23",
    "season": 6,
    "episode": 23,
    "title": "The Pajama War",
    "status": "Recommended",
    "reason": "Finn and PB character development."
  },
  {
    "id": "S06E24",
    "season": 6,
    "episode": 24,
    "title": "Evergreen",
    "status": "Required",
    "reason": "Ice King crown backstory; prehistoric epoch of the elementals."
  },
  {
    "id": "S06E25",
    "season": 6,
    "episode": 25,
    "title": "Astral Plane",
    "status": "Recommended",
    "reason": "Lore setup with the Catalyst Comet |  Grob Gob Glob Grod |  and Martin."
  },
  {
    "id": "S06E26",
    "season": 6,
    "episode": 26,
    "title": "Gold Stars",
    "status": "Recommended",
    "reason": "Lich plot; Sweet Pea faces the King of Ooo."
  },
  {
    "id": "S06E27",
    "season": 6,
    "episode": 27,
    "title": "The Visitor",
    "status": "Required",
    "reason": "Finn's Dad plot; Martin's arrival in Ooo."
  },
  {
    "id": "S06E28",
    "season": 6,
    "episode": 28,
    "title": "The Mountain",
    "status": "Recommended",
    "reason": "Lemongrab existential characterization."
  },
  {
    "id": "S06E29",
    "season": 6,
    "episode": 29,
    "title": "Dark Purple",
    "status": "Filler",
    "reason": "Susan Strong plot; Super Porp factory investigation."
  },
  {
    "id": "S06E30",
    "season": 6,
    "episode": 30,
    "title": "The Diary",
    "status": "Required",
    "reason": "Focuses on Jake's son TV solving a mystery."
  },
  {
    "id": "S06E31",
    "season": 6,
    "episode": 31,
    "title": "Walnuts & Rain",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S06E32",
    "season": 6,
    "episode": 32,
    "title": "Friends Forever",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S06E33",
    "season": 6,
    "episode": 33,
    "title": "Jermaine",
    "status": "Required",
    "reason": "Finn and Jake family development; formal introduction of their brother Jermaine."
  },
  {
    "id": "S06E34",
    "season": 6,
    "episode": 34,
    "title": "Chips & Ice Cream",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S06E35",
    "season": 6,
    "episode": 35,
    "title": "Graybles 1000+",
    "status": "Recommended",
    "reason": "Shows major hints to the far future of Ooo."
  },
  {
    "id": "S06E36",
    "season": 6,
    "episode": 36,
    "title": "Hoots",
    "status": "Required",
    "reason": "Cosmic Owl development; hints at Gunter's true identity."
  },
  {
    "id": "S06E37",
    "season": 6,
    "episode": 37,
    "title": "Water Park Prank",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S06E38",
    "season": 6,
    "episode": 38,
    "title": "You Forgot Your Floaties",
    "status": "Required",
    "reason": "Magic Man plot; Betty's transformation."
  },
  {
    "id": "S06E39",
    "season": 6,
    "episode": 39,
    "title": "Be Sweet",
    "status": "Recommended",
    "reason": "Hint for the Catalyst Comet; LSP babysits Sweet Pea."
  },
  {
    "id": "S06E40",
    "season": 6,
    "episode": 40,
    "title": "Orgalorg",
    "status": "Required",
    "reason": "Introduces the ancient entity Orgalorg."
  },
  {
    "id": "S06E41",
    "season": 6,
    "episode": 41,
    "title": "On the Lem",
    "status": "Recommended",
    "reason": "Finn's Dad plot; Martin's sci-fi adventures."
  },
  {
    "id": "S06E42",
    "season": 6,
    "episode": 42,
    "title": "Hot Diggity Doom",
    "status": "Required",
    "reason": "Election in the Candy Kingdom; King of Ooo takes over."
  },
  {
    "id": "S06E43",
    "season": 6,
    "episode": 43,
    "title": "The Comet",
    "status": "Required",
    "reason": "Catalyst Comet climax; resolves Martin's arc and Orgalorg's threat."
  },
  {
    "id": "S07E01",
    "season": 7,
    "episode": 1,
    "title": "Bonnie & Neddy",
    "status": "Required",
    "reason": "King of Ooo; Candy Kingdom; PB's brother Neddy."
  },
  {
    "id": "S07E02",
    "season": 7,
    "episode": 2,
    "title": "Varmints",
    "status": "Required",
    "reason": "PB and Marceline relationship development and background story."
  },
  {
    "id": "S07E03",
    "season": 7,
    "episode": 3,
    "title": "Cherry Cream Soda",
    "status": "Recommended",
    "reason": "Sequel to Root Beer Guy."
  },
  {
    "id": "S07E04",
    "season": 7,
    "episode": 4,
    "title": "Mama Said",
    "status": "Filler",
    "reason": "Canyon returns."
  },
  {
    "id": "S07E05",
    "season": 7,
    "episode": 5,
    "title": "Football",
    "status": "Filler",
    "reason": "BMO and Football."
  },
  {
    "id": "S07E06",
    "season": 7,
    "episode": 6,
    "title": "Marceline The Vampire Queen (1)",
    "status": "Required",
    "reason": "Stakes Part 1: Marceline backstory and plot."
  },
  {
    "id": "S07E07",
    "season": 7,
    "episode": 7,
    "title": "Everything Stays (2)",
    "status": "Required",
    "reason": "Stakes Part 2: Marceline backstory and plot."
  },
  {
    "id": "S07E08",
    "season": 7,
    "episode": 8,
    "title": "Vamps About (3)",
    "status": "Required",
    "reason": "Stakes Part 3: Marceline backstory and plot."
  },
  {
    "id": "S07E09",
    "season": 7,
    "episode": 9,
    "title": "Empress Eyes (4)",
    "status": "Required",
    "reason": "Stakes Part 4: Marceline backstory and plot."
  },
  {
    "id": "S07E10",
    "season": 7,
    "episode": 10,
    "title": "May I Come In? (5)",
    "status": "Required",
    "reason": "Stakes Part 5: Marceline backstory and plot."
  },
  {
    "id": "S07E11",
    "season": 7,
    "episode": 11,
    "title": "Take Her Back (6)",
    "status": "Required",
    "reason": "Stakes Part 6: Marceline backstory and plot."
  },
  {
    "id": "S07E12",
    "season": 7,
    "episode": 12,
    "title": "Checkmate (7)",
    "status": "Required",
    "reason": "Stakes Part 7: Marceline backstory and plot."
  },
  {
    "id": "S07E13",
    "season": 7,
    "episode": 13,
    "title": "The Dark Cloud (8)",
    "status": "Required",
    "reason": "Stakes Part 8: Marceline backstory and plot."
  },
  {
    "id": "S07E14",
    "season": 7,
    "episode": 14,
    "title": "The More You Moe (1)",
    "status": "Required",
    "reason": "MOs backstory |  part 1."
  },
  {
    "id": "S07E15",
    "season": 7,
    "episode": 15,
    "title": "The Moe You Know (2)",
    "status": "Required",
    "reason": "MOs backstory |  part 2."
  },
  {
    "id": "S07E16",
    "season": 7,
    "episode": 16,
    "title": "Summer Showers",
    "status": "Required",
    "reason": "Viola story."
  },
  {
    "id": "S07E17",
    "season": 7,
    "episode": 17,
    "title": "Angel Face",
    "status": "Filler",
    "reason": "BMO plays cowboy."
  },
  {
    "id": "S07E18",
    "season": 7,
    "episode": 18,
    "title": "President Porpoise is Missing",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S07E19",
    "season": 7,
    "episode": 19,
    "title": "Blank Eyed Girls",
    "status": "Filler",
    "reason": "Filler episode."
  },
  {
    "id": "S07E20",
    "season": 7,
    "episode": 20,
    "title": "Bad Jubies",
    "status": "Recommended",
    "reason": "Stop-motion guest animated episode."
  },
  {
    "id": "S07E21",
    "season": 7,
    "episode": 21,
    "title": "King's Ransom",
    "status": "Required",
    "reason": "Ice King crown quest; Betty and Gunter."
  },
  {
    "id": "S07E22",
    "season": 7,
    "episode": 22,
    "title": "Scamps",
    "status": "Filler",
    "reason": "King of Ooo reform attempt."
  },
  {
    "id": "S07E23",
    "season": 7,
    "episode": 23,
    "title": "Crossover",
    "status": "Required",
    "reason": "Farmworld resolution; Lich and Ice Finn."
  },
  {
    "id": "S07E24",
    "season": 7,
    "episode": 24,
    "title": "Hall of Egress",
    "status": "Required",
    "reason": "Psychological puzzle episode; highly acclaimed."
  },
  {
    "id": "S07E25",
    "season": 7,
    "episode": 25,
    "title": "Flute Spell",
    "status": "Required",
    "reason": "Huntress Wizard relationship development."
  },
  {
    "id": "S07E26",
    "season": 7,
    "episode": 26,
    "title": "The Thin Yellow Line",
    "status": "Filler",
    "reason": "Banana Guard subculture; PB character development."
  },
  {
    "id": "S08E01",
    "season": 8,
    "episode": 1,
    "title": "Broke His Crown",
    "status": "Required",
    "reason": "Simon's crown backstory; Betty |  PB |  and Marceline."
  },
  {
    "id": "S08E02",
    "season": 8,
    "episode": 2,
    "title": "Don't Look",
    "status": "Recommended",
    "reason": "How Finn perceives others; psychological insight."
  },
  {
    "id": "S08E03",
    "season": 8,
    "episode": 3,
    "title": "Beyond the Grotto",
    "status": "Filler",
    "reason": "Guest animated portal episode."
  },
  {
    "id": "S08E04",
    "season": 8,
    "episode": 4,
    "title": "Lady Rainicorn of the Crystal Dimension",
    "status": "Required",
    "reason": "Lore on Rainicorns and TV's development."
  },
  {
    "id": "S08E05",
    "season": 8,
    "episode": 5,
    "title": "I Am a Sword",
    "status": "Required",
    "reason": "Finn Sword development."
  },
  {
    "id": "S08E06",
    "season": 8,
    "episode": 6,
    "title": "Bun Bun",
    "status": "Filler",
    "reason": "Bun Bun introduced; Flame King update."
  },
  {
    "id": "S08E07",
    "season": 8,
    "episode": 7,
    "title": "Normal Man",
    "status": "Required",
    "reason": "Magic Man / Normal Man and Mars plot."
  },
  {
    "id": "S08E08",
    "season": 8,
    "episode": 8,
    "title": "Elemental",
    "status": "Required",
    "reason": "Patience St. Pim introduction; lore on Elementals."
  },
  {
    "id": "S08E09",
    "season": 8,
    "episode": 9,
    "title": "Five Short Tables",
    "status": "Recommended",
    "reason": "Genderswap Grayble variant."
  },
  {
    "id": "S08E10",
    "season": 8,
    "episode": 10,
    "title": "The Music Hole",
    "status": "Required",
    "reason": "Finn Sword aftermath; music contest."
  },
  {
    "id": "S08E11",
    "season": 8,
    "episode": 11,
    "title": "Daddy-Daughter Card Wars",
    "status": "Required",
    "reason": "Card Wars follow-up; development of Jake and his daughter Charlie."
  },
  {
    "id": "S08E12",
    "season": 8,
    "episode": 12,
    "title": "Pre-boot",
    "status": "Required",
    "reason": "Susan development; Dr. Gross."
  },
  {
    "id": "S08E13",
    "season": 8,
    "episode": 13,
    "title": "Reboot",
    "status": "Required",
    "reason": "Susan development; clash of swords."
  },
  {
    "id": "S08E14",
    "season": 8,
    "episode": 14,
    "title": "Two Swords",
    "status": "Required",
    "reason": "Grass Finn development; Fern's origin."
  },
  {
    "id": "S08E15",
    "season": 8,
    "episode": 15,
    "title": "Do No Harm",
    "status": "Recommended",
    "reason": "Fern the Human adjusting to life."
  },
  {
    "id": "S08E16",
    "season": 8,
    "episode": 16,
    "title": "Wheels",
    "status": "Required",
    "reason": "Jake's granddaughter Bronwyn and family dynamics."
  },
  {
    "id": "S08E17",
    "season": 8,
    "episode": 17,
    "title": "High Strangeness",
    "status": "Recommended",
    "reason": "Tree Trunks' space family and PB's space program."
  },
  {
    "id": "S08E18",
    "season": 8,
    "episode": 18,
    "title": "Horse and Ball",
    "status": "Filler",
    "reason": "James Baxter returns."
  },
  {
    "id": "S08E19",
    "season": 8,
    "episode": 19,
    "title": "Jelly Beans Have Power",
    "status": "Required",
    "reason": "PB's elemental powers wake up."
  },
  {
    "id": "S08E20",
    "season": 8,
    "episode": 20,
    "title": "Islands Part 1: The Invitation",
    "status": "Required",
    "reason": "Islands Miniseries: Susan Strong and Humans backstory."
  },
  {
    "id": "S08E21",
    "season": 8,
    "episode": 21,
    "title": "Islands Part 2: Whipple the Happy Dragon",
    "status": "Required",
    "reason": "Islands Miniseries: Susan Strong and Humans backstory."
  },
  {
    "id": "S08E22",
    "season": 8,
    "episode": 22,
    "title": "Islands Part 3: Mysterious Island",
    "status": "Required",
    "reason": "Islands Miniseries: Susan Strong and Humans backstory."
  },
  {
    "id": "S08E23",
    "season": 8,
    "episode": 23,
    "title": "Islands Part 4: Imaginary Resources",
    "status": "Required",
    "reason": "Islands Miniseries: Susan Strong and Humans backstory."
  },
  {
    "id": "S08E24",
    "season": 8,
    "episode": 24,
    "title": "Islands Part 5: Hide and Seek",
    "status": "Required",
    "reason": "Islands Miniseries: Susan Strong and Humans backstory."
  },
  {
    "id": "S08E25",
    "season": 8,
    "episode": 25,
    "title": "Islands Part 6: Min & Marty",
    "status": "Required",
    "reason": "Islands Miniseries: Susan Strong and Humans backstory."
  },
  {
    "id": "S08E26",
    "season": 8,
    "episode": 26,
    "title": "Islands Part 7: Helpers",
    "status": "Required",
    "reason": "Islands Miniseries: Susan Strong and Humans backstory."
  },
  {
    "id": "S08E27",
    "season": 8,
    "episode": 27,
    "title": "Islands Part 8: The Light Cloud",
    "status": "Required",
    "reason": "Islands Miniseries: Susan Strong and Humans backstory."
  },
  {
    "id": "S09E01",
    "season": 9,
    "episode": 1,
    "title": "Orb",
    "status": "Required",
    "reason": "Bridges Islands and Elements; dreamscape sequences."
  },
  {
    "id": "S09E02",
    "season": 9,
    "episode": 2,
    "title": "Elements Part 1: Skyhooks",
    "status": "Required",
    "reason": "Elements Miniseries: Changes in Ooo during absence."
  },
  {
    "id": "S09E03",
    "season": 9,
    "episode": 3,
    "title": "Elements Part 2: Bespoken For",
    "status": "Required",
    "reason": "Elements Miniseries: Changes in Ooo during absence."
  },
  {
    "id": "S09E04",
    "season": 9,
    "episode": 4,
    "title": "Elements Part 3: Winter Light",
    "status": "Required",
    "reason": "Elements Miniseries: Changes in Ooo during absence."
  },
  {
    "id": "S09E05",
    "season": 9,
    "episode": 5,
    "title": "Elements Part 4: Cloudy",
    "status": "Required",
    "reason": "Elements Miniseries: Changes in Ooo during absence."
  },
  {
    "id": "S09E06",
    "season": 9,
    "episode": 6,
    "title": "Elements Part 5: Slime Central",
    "status": "Required",
    "reason": "Elements Miniseries: Changes in Ooo during absence."
  },
  {
    "id": "S09E07",
    "season": 9,
    "episode": 7,
    "title": "Elements Part 6: Happy Warrior",
    "status": "Required",
    "reason": "Elements Miniseries: Changes in Ooo during absence."
  },
  {
    "id": "S09E08",
    "season": 9,
    "episode": 8,
    "title": "Elements Part 7: Hero Heart",
    "status": "Required",
    "reason": "Elements Miniseries: Changes in Ooo during absence."
  },
  {
    "id": "S09E09",
    "season": 9,
    "episode": 9,
    "title": "Elements Part 8: Skyhooks II",
    "status": "Required",
    "reason": "Elements Miniseries: Changes in Ooo during absence."
  },
  {
    "id": "S09E10",
    "season": 9,
    "episode": 10,
    "title": "Abstract",
    "status": "Required",
    "reason": "Jake's form change and acceptance."
  },
  {
    "id": "S09E11",
    "season": 9,
    "episode": 11,
    "title": "Ketchup",
    "status": "Recommended",
    "reason": "Marceline and BMO tell stories; minor backstory."
  },
  {
    "id": "S09E12",
    "season": 9,
    "episode": 12,
    "title": "Fionna and Cake and Fionna",
    "status": "Recommended",
    "reason": "Fionna and Cake plot exploration."
  },
  {
    "id": "S09E13",
    "season": 9,
    "episode": 13,
    "title": "Whispers",
    "status": "Required",
    "reason": "Sweet Pea confronts the Lich's whispers."
  },
  {
    "id": "S09E14",
    "season": 9,
    "episode": 14,
    "title": "Three Buckets",
    "status": "Required",
    "reason": "Climax of Fern the Human's arc."
  },
  {
    "id": "S10E01",
    "season": 10,
    "episode": 1,
    "title": "The Wild Hunt",
    "status": "Required",
    "reason": "Gumbald plot setup; Finn's trauma."
  },
  {
    "id": "S10E02",
    "season": 10,
    "episode": 2,
    "title": "Always BMO Closing",
    "status": "Required",
    "reason": "Gumbald plot; BMO salesmanship."
  },
  {
    "id": "S10E03",
    "season": 10,
    "episode": 3,
    "title": "Son of Rap Bear",
    "status": "Recommended",
    "reason": "Flame Princess arc resolution."
  },
  {
    "id": "S10E04",
    "season": 10,
    "episode": 4,
    "title": "Bonnibel Bubblegum",
    "status": "Required",
    "reason": "Gumbald backstory; early Candy Kingdom."
  },
  {
    "id": "S10E05",
    "season": 10,
    "episode": 5,
    "title": "Seventeen",
    "status": "Required",
    "reason": "Fern and Gumbald plot; Finn's 17th birthday."
  },
  {
    "id": "S10E06",
    "season": 10,
    "episode": 6,
    "title": "Ring of Fire",
    "status": "Recommended",
    "reason": "Tree Trunks backstory and romance."
  },
  {
    "id": "S10E07",
    "season": 10,
    "episode": 7,
    "title": "Marcy & Hunson",
    "status": "Required",
    "reason": "Marceline and her father."
  },
  {
    "id": "S10E08",
    "season": 10,
    "episode": 8,
    "title": "The First Investigation",
    "status": "Required",
    "reason": "Jake development; Joshua and Margaret's old office."
  },
  {
    "id": "S10E09",
    "season": 10,
    "episode": 9,
    "title": "Blenanas",
    "status": "Filler",
    "reason": "Finn and BMO make a funny zine."
  },
  {
    "id": "S10E10",
    "season": 10,
    "episode": 10,
    "title": "Jake the Starchild",
    "status": "Required",
    "reason": "Jake's alien heritage."
  },
  {
    "id": "S10E11",
    "season": 10,
    "episode": 11,
    "title": "Temple of Mars",
    "status": "Required",
    "reason": "Betty and Jermaine on Mars."
  },
  {
    "id": "S10E12",
    "season": 10,
    "episode": 12,
    "title": "Gumbaldia",
    "status": "Required",
    "reason": "Gumbald's preparations for war."
  },
  {
    "id": "S10E13",
    "season": 10,
    "episode": 13,
    "title": "Come Along with Me",
    "status": "Required",
    "reason": "Series finale."
  }
];
