const EPISODES = [
  {
    "id": "S01E01",
    "season": 1,
    "episode": 1,
    "title": "\"Slumber Party Panic\"",
    "status": "\"required\"",
    "reason": "\"A great intro episode for three of the five main characters: Finn |  Jake |  and Princess Bubblegum.\""
  },
  {
    "id": "S01E02",
    "season": 1,
    "episode": 2,
    "title": "\"Trouble in Lumpy Space*\"",
    "status": "\"recommended\"",
    "reason": "\"Introduces LSP (episode out of order). Great characterization for Finn |  Jake |  and their friendship.\""
  },
  {
    "id": "S01E03",
    "season": 1,
    "episode": 3,
    "title": "\"Prisoners of Love\"",
    "status": "\"required\"",
    "reason": "\"Introduces Ice King and his obsession (episode out of order).\""
  },
  {
    "id": "S01E04",
    "season": 1,
    "episode": 4,
    "title": "\"Tree Trunks\"",
    "status": "\"recommended\"",
    "reason": "\"Introduces Tree Trunks; setting up a character plotline that returns in later episodes.\""
  },
  {
    "id": "S01E05",
    "season": 1,
    "episode": 5,
    "title": "\"The Enchiridion\"",
    "status": "\"required\"",
    "reason": "\"A good intro to the series |  plus introduces the important Enchiridion and Finn's hero alignment.\""
  },
  {
    "id": "S01E06",
    "season": 1,
    "episode": 6,
    "title": "\"The Jiggler\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S01E07",
    "season": 1,
    "episode": 7,
    "title": "\"Ricardio the Heart Guy\"",
    "status": "\"recommended\"",
    "reason": "\"Finn and PB development; starts Finn's crush on PB and sets up a returning plot with Ricardio.\""
  },
  {
    "id": "S01E08",
    "season": 1,
    "episode": 8,
    "title": "\"Business Time*\"",
    "status": "\"filler\"",
    "reason": "\"First mention of Ooo being post-apocalyptic.\""
  },
  {
    "id": "S01E09",
    "season": 1,
    "episode": 9,
    "title": "\"My Two Favorite People\"",
    "status": "\"required\"",
    "reason": "\"Intros the Jake and Lady Rainicorn plotline and develops their relationships.\""
  },
  {
    "id": "S01E10",
    "season": 1,
    "episode": 10,
    "title": "\"Memories of Boom Boom Mountain\"",
    "status": "\"required\"",
    "reason": "\"Important backstory looking at how Finn was adopted into Jake's family.\""
  },
  {
    "id": "S01E11",
    "season": 1,
    "episode": 11,
    "title": "\"Wizard\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S01E12",
    "season": 1,
    "episode": 12,
    "title": "\"Evicted!\"",
    "status": "\"required\"",
    "reason": "\"Introduces Marceline the Vampire Queen.\""
  },
  {
    "id": "S01E13",
    "season": 1,
    "episode": 13,
    "title": "\"City of Thieves\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S01E14",
    "season": 1,
    "episode": 14,
    "title": "\"The Witch's Garden\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S01E15",
    "season": 1,
    "episode": 15,
    "title": "\"What is Life?\"",
    "status": "\"recommended\"",
    "reason": "\"Introduces NEPTR |  as well as great Ice King characterization.\""
  },
  {
    "id": "S01E16",
    "season": 1,
    "episode": 16,
    "title": "\"Ocean of Fear\"",
    "status": "\"required\"",
    "reason": "\"Introduces Finn's phobia of the ocean |  which is important for character development and backstory.\""
  },
  {
    "id": "S01E17",
    "season": 1,
    "episode": 17,
    "title": "\"Wedding Bells Thaw\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S01E18",
    "season": 1,
    "episode": 18,
    "title": "\"Dungeon\"",
    "status": "\"recommended\"",
    "reason": "\"Great characterization of Finn and Jake.\""
  },
  {
    "id": "S01E19",
    "season": 1,
    "episode": 19,
    "title": "\"The Duke\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode introducing the Duke of Nuts.\""
  },
  {
    "id": "S01E20",
    "season": 1,
    "episode": 20,
    "title": "\"Freak City*\"",
    "status": "\"required\"",
    "reason": "\"Introduces Magic Man |  an important supporting character.\""
  },
  {
    "id": "S01E21",
    "season": 1,
    "episode": 21,
    "title": "\"Donny\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S01E22",
    "season": 1,
    "episode": 22,
    "title": "\"Henchman*\"",
    "status": "\"required\"",
    "reason": "\"Establishes Finn and Marceline as friends.\""
  },
  {
    "id": "S01E23",
    "season": 1,
    "episode": 23,
    "title": "\"Rainy Day Daydream*\"",
    "status": "\"filler\"",
    "reason": "\"Good standalone episode to show someone who has never seen the show before.\""
  },
  {
    "id": "S01E24",
    "season": 1,
    "episode": 24,
    "title": "\"What Have You Done?*\"",
    "status": "\"recommended\"",
    "reason": "\"Ice King's desire to have friends and his delusion of friendship; highlights Finn's righteousness.\""
  },
  {
    "id": "S01E25",
    "season": 1,
    "episode": 25,
    "title": "\"His Hero\"",
    "status": "\"required\"",
    "reason": "\"Introduces the Lich and Billy.\""
  },
  {
    "id": "S01E26",
    "season": 1,
    "episode": 26,
    "title": "\"Gut Grinder\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S02E01",
    "season": 2,
    "episode": 1,
    "title": "\"It Came from the Nightosphere\"",
    "status": "\"required\"",
    "reason": "\"Significant to Marceline's personal plotline |  with Gunter foreshadowing.\""
  },
  {
    "id": "S02E02",
    "season": 2,
    "episode": 2,
    "title": "\"The Eyes*\"",
    "status": "\"filler\"",
    "reason": "\"Ice King development.\""
  },
  {
    "id": "S02E03",
    "season": 2,
    "episode": 3,
    "title": "\"Loyalty to the King\"",
    "status": "\"recommended\"",
    "reason": "\"Great Ice King characterization.\""
  },
  {
    "id": "S02E04",
    "season": 2,
    "episode": 4,
    "title": "\"Blood Under the Skin\"",
    "status": "\"recommended\"",
    "reason": "\"Finn armor quest; highly humorous episode.\""
  },
  {
    "id": "S02E05",
    "season": 2,
    "episode": 5,
    "title": "\"Storytelling\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S02E06",
    "season": 2,
    "episode": 6,
    "title": "\"Slow Love\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S02E07",
    "season": 2,
    "episode": 7,
    "title": "\"Power Animal\"",
    "status": "\"recommended\"",
    "reason": "\"Great Jake characterization.\""
  },
  {
    "id": "S02E08",
    "season": 2,
    "episode": 8,
    "title": "\"Crystals Have Power\"",
    "status": "\"recommended\"",
    "reason": "\"Follow up episode to Tree Trunks.\""
  },
  {
    "id": "S02E09",
    "season": 2,
    "episode": 9,
    "title": "\"The Other Tarts\"",
    "status": "\"recommended\"",
    "reason": "\"Introduces Princess Bubblegum’s insensitive micromanaging tendencies.\""
  },
  {
    "id": "S02E10",
    "season": 2,
    "episode": 10,
    "title": "\"To Cut a Woman's Hair\"",
    "status": "\"required\"",
    "reason": "\"Finn development; furthers his crush on PB in an important way.\""
  },
  {
    "id": "S02E11",
    "season": 2,
    "episode": 11,
    "title": "\"The Chamber of Frozen Blades\"",
    "status": "\"required\"",
    "reason": "\"Ice King and Ninja-style investigation.\""
  },
  {
    "id": "S02E12",
    "season": 2,
    "episode": 12,
    "title": "\"Her Parents\"",
    "status": "\"required\"",
    "reason": "\"Continuation of Jake and Lady Rainicorn storyline.\""
  },
  {
    "id": "S02E13",
    "season": 2,
    "episode": 13,
    "title": "\"The Pods\"",
    "status": "\"recommended\"",
    "reason": "\"Clever standalone episode.\""
  },
  {
    "id": "S02E14",
    "season": 2,
    "episode": 14,
    "title": "\"The Silent King\"",
    "status": "\"recommended\"",
    "reason": "\"Introduces details that set up a future episode.\""
  },
  {
    "id": "S02E15",
    "season": 2,
    "episode": 15,
    "title": "\"The Real You\"",
    "status": "\"required\"",
    "reason": "\"Finn tries to look smart for PB; introduces the wormhole.\""
  },
  {
    "id": "S02E16",
    "season": 2,
    "episode": 16,
    "title": "\"Guardians of Sunshine\"",
    "status": "\"recommended\"",
    "reason": "\"Unique episode involving a retro video game art style change.\""
  },
  {
    "id": "S02E17",
    "season": 2,
    "episode": 17,
    "title": "\"Death in Bloom\"",
    "status": "\"required\"",
    "reason": "\"Separates the Nightosphere from the Dead Worlds; introduces Peppermint Butler's dark magic abilities.\""
  },
  {
    "id": "S02E18",
    "season": 2,
    "episode": 18,
    "title": "\"Susan Strong*\"",
    "status": "\"required\"",
    "reason": "\"Significant for Susan's possible humanity; Susan becomes an important recurring character.\""
  },
  {
    "id": "S02E19",
    "season": 2,
    "episode": 19,
    "title": "\"Mystery Train\"",
    "status": "\"recommended\"",
    "reason": "\"Marks Finn's birthday and aging.\""
  },
  {
    "id": "S02E20",
    "season": 2,
    "episode": 20,
    "title": "\"Go With Me\"",
    "status": "\"required\"",
    "reason": "\"Important character dynamics between Finn |  Marceline |  and PB.\""
  },
  {
    "id": "S02E21",
    "season": 2,
    "episode": 21,
    "title": "\"Belly of the Beast\"",
    "status": "\"recommended\"",
    "reason": "\"Finn and Jake try to save giant teddy bears inside a monster.\""
  },
  {
    "id": "S02E22",
    "season": 2,
    "episode": 22,
    "title": "\"The Limit*\"",
    "status": "\"required\"",
    "reason": "\"Jake character development; introduces the Ancient Sleeping Magi of Life Giving (APTWE).\""
  },
  {
    "id": "S02E23",
    "season": 2,
    "episode": 23,
    "title": "\"Video Makers\"",
    "status": "\"required\"",
    "reason": "\"Great characterization for Finn and Jake.\""
  },
  {
    "id": "S02E24",
    "season": 2,
    "episode": 24,
    "title": "\"Mortal Folly\"",
    "status": "\"required\"",
    "reason": "\"Lich plotline; introduces the Lich as the primary antagonist.\""
  },
  {
    "id": "S02E25",
    "season": 2,
    "episode": 25,
    "title": "\"Mortal Recoil\"",
    "status": "\"required\"",
    "reason": "\"Lich plotline; direct continuation of Mortal Folly.\""
  },
  {
    "id": "S02E26",
    "season": 2,
    "episode": 26,
    "title": "\"Heat Signature\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S03E01",
    "season": 3,
    "episode": 1,
    "title": "\"Conquest of Cuteness\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S03E02",
    "season": 3,
    "episode": 2,
    "title": "\"Morituri Te Salutamus\"",
    "status": "\"recommended\"",
    "reason": "\"Great characterization of Finn and Jake's friendship.\""
  },
  {
    "id": "S03E03",
    "season": 3,
    "episode": 3,
    "title": "\"Memory of Memory\"",
    "status": "\"required\"",
    "reason": "\"Introduces Hambo and reveals Marceline's backstory.\""
  },
  {
    "id": "S03E04",
    "season": 3,
    "episode": 4,
    "title": "\"Hitman\"",
    "status": "\"recommended\"",
    "reason": "\"Great Ice King episode.\""
  },
  {
    "id": "S03E05",
    "season": 3,
    "episode": 5,
    "title": "\"Too Young*\"",
    "status": "\"required\"",
    "reason": "\"PB background |  resolves the Season 2 finale |  and introduces the Lemongrab plot.\""
  },
  {
    "id": "S03E06",
    "season": 3,
    "episode": 6,
    "title": "\"The Monster\"",
    "status": "\"recommended\"",
    "reason": "\"Establishes LSP as a homeless runaway.\""
  },
  {
    "id": "S03E07",
    "season": 3,
    "episode": 7,
    "title": "\"Still\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S03E08",
    "season": 3,
    "episode": 8,
    "title": "\"Wizard Battle\"",
    "status": "\"required\"",
    "reason": "\"Introduces wizard characters and factions; Finn and PB development.\""
  },
  {
    "id": "S03E09",
    "season": 3,
    "episode": 9,
    "title": "\"Fionna and Cake*\"",
    "status": "\"recommended\"",
    "reason": "\"Fan favorite genderswap episode reflecting Ice King's fanfiction.\""
  },
  {
    "id": "S03E10",
    "season": 3,
    "episode": 10,
    "title": "\"What Was Missing\"",
    "status": "\"required\"",
    "reason": "\"Important characterization and musical interaction between characters.\""
  },
  {
    "id": "S03E11",
    "season": 3,
    "episode": 11,
    "title": "\"Apple Thief\"",
    "status": "\"recommended\"",
    "reason": "\"Begins Tree Trunks and Mr. Pig's storyline.\""
  },
  {
    "id": "S03E12",
    "season": 3,
    "episode": 12,
    "title": "\"The Creeps*\"",
    "status": "\"required\"",
    "reason": "\"Hints to a future episode; features psychological mystery and foreshadowing.\""
  },
  {
    "id": "S03E13",
    "season": 3,
    "episode": 13,
    "title": "\"From Bad to Worse\"",
    "status": "\"recommended\"",
    "reason": "\"Continues the zombie storyline from S1E1.\""
  },
  {
    "id": "S03E14",
    "season": 3,
    "episode": 14,
    "title": "\"Beautopia*\"",
    "status": "\"required\"",
    "reason": "\"Continues Susan Strong's narrative.\""
  },
  {
    "id": "S03E15",
    "season": 3,
    "episode": 15,
    "title": "\"No One Can Hear You\"",
    "status": "\"recommended\"",
    "reason": "\"Highly surreal and disturbing episode.\""
  },
  {
    "id": "S03E16",
    "season": 3,
    "episode": 16,
    "title": "\"Jake vs Me-Mow\"",
    "status": "\"recommended\"",
    "reason": "\"Introduces Me-Mow; fan-created character.\""
  },
  {
    "id": "S03E17",
    "season": 3,
    "episode": 17,
    "title": "\"Thank You\"",
    "status": "\"required\"",
    "reason": "\"Heartwarming story of a Snow Golem and a Fire Wolf; highly acclaimed.\""
  },
  {
    "id": "S03E18",
    "season": 3,
    "episode": 18,
    "title": "\"The New Frontier\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S03E19",
    "season": 3,
    "episode": 19,
    "title": "\"Holly Jolly Secrets 1\"",
    "status": "\"required\"",
    "reason": "\"Ice King and Mushroom War plot; essential Simon Petrikov backstory.\""
  },
  {
    "id": "S03E20",
    "season": 3,
    "episode": 20,
    "title": "\"Holly Jolly Secrets 2\"",
    "status": "\"required\"",
    "reason": "\"Ice King and Mushroom War plot; part two of Simon's backstory.\""
  },
  {
    "id": "S03E21",
    "season": 3,
    "episode": 21,
    "title": "\"Marceline's Closet\"",
    "status": "\"recommended\"",
    "reason": "\"Great Marceline characterization.\""
  },
  {
    "id": "S03E22",
    "season": 3,
    "episode": 22,
    "title": "\"Paper Pete\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S03E23",
    "season": 3,
    "episode": 23,
    "title": "\"Another Way\"",
    "status": "\"recommended\"",
    "reason": "\"Great Finn characterization; chaotic and humorous.\""
  },
  {
    "id": "S03E24",
    "season": 3,
    "episode": 24,
    "title": "\"Ghost Princess\"",
    "status": "\"recommended\"",
    "reason": "\"Resolves Ghost Princess's storyline.\""
  },
  {
    "id": "S03E25",
    "season": 3,
    "episode": 25,
    "title": "\"Dad's Dungeon\"",
    "status": "\"required\"",
    "reason": "\"Finn and Jake family background and trial.\""
  },
  {
    "id": "S03E26",
    "season": 3,
    "episode": 26,
    "title": "\"Incendium Pt.1*\"",
    "status": "\"required\"",
    "reason": "\"Flame Princess plot introduction.\""
  },
  {
    "id": "S04E01",
    "season": 4,
    "episode": 1,
    "title": "\"Hot to the Touch*\"",
    "status": "\"required\"",
    "reason": "\"Flame Princess subplot; follow-up to the season 3 finale.\""
  },
  {
    "id": "S04E02",
    "season": 4,
    "episode": 2,
    "title": "\"Five Short Graybles*\"",
    "status": "\"recommended\"",
    "reason": "\"Introduces the Graybles format; features the exploded map of Earth in the intro.\""
  },
  {
    "id": "S04E03",
    "season": 4,
    "episode": 3,
    "title": "\"Web Weirdos\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S04E05",
    "season": 4,
    "episode": 5,
    "title": "\"Return to the Nightosphere\"",
    "status": "\"required\"",
    "reason": "\"Marceline background and exploration of the Nightosphere.\""
  },
  {
    "id": "S04E06",
    "season": 4,
    "episode": 6,
    "title": "\"Daddy's Little Monster\"",
    "status": "\"required\"",
    "reason": "\"Marceline background; follow-up to Return to the Nightosphere.\""
  },
  {
    "id": "S04E07",
    "season": 4,
    "episode": 7,
    "title": "\"In Your Footsteps*\"",
    "status": "\"filler\"",
    "reason": "\"Mainly filler |  but critical ending showing the Enchiridion falling into the Lich's hands.\""
  },
  {
    "id": "S04E08",
    "season": 4,
    "episode": 8,
    "title": "\"Hug Wolf\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S04E09",
    "season": 4,
    "episode": 9,
    "title": "\"Princess Monster Wife\"",
    "status": "\"recommended\"",
    "reason": "\"Fabulous Ice King story with a tragic ending.\""
  },
  {
    "id": "S04E10",
    "season": 4,
    "episode": 10,
    "title": "\"Goliad*\"",
    "status": "\"required\"",
    "reason": "\"Finn and PB character development; introduces PB's clone/successor Goliad.\""
  },
  {
    "id": "S04E11",
    "season": 4,
    "episode": 11,
    "title": "\"Beyond this Earthly Realm\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S04E12",
    "season": 4,
    "episode": 12,
    "title": "\"Gotcha!\"",
    "status": "\"recommended\"",
    "reason": "\"LSP focus episode.\""
  },
  {
    "id": "S04E13",
    "season": 4,
    "episode": 13,
    "title": "\"Princess Cookies\"",
    "status": "\"recommended\"",
    "reason": "\"Great Jake characterization and emotional weight.\""
  },
  {
    "id": "S04E14",
    "season": 4,
    "episode": 14,
    "title": "\"Card Wars*\"",
    "status": "\"recommended\"",
    "reason": "\"Fun episode with Finn and Jake development; establishes the Card Wars game.\""
  },
  {
    "id": "S04E15",
    "season": 4,
    "episode": 15,
    "title": "\"Sons of Mars\"",
    "status": "\"required\"",
    "reason": "\"Introduces Grob Gob Glob Grod and Mars lore.\""
  },
  {
    "id": "S04E16",
    "season": 4,
    "episode": 16,
    "title": "\"Burning Low*\"",
    "status": "\"required\"",
    "reason": "\"Flame Princess plot and relationship development.\""
  },
  {
    "id": "S04E17",
    "season": 4,
    "episode": 17,
    "title": "\"BMO Noire\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S04E18",
    "season": 4,
    "episode": 18,
    "title": "\"King Worm*\"",
    "status": "\"recommended\"",
    "reason": "\"Psychedelic dream episode hinting at future events.\""
  },
  {
    "id": "S04E19",
    "season": 4,
    "episode": 19,
    "title": "\"Lady & Peebles\"",
    "status": "\"required\"",
    "reason": "\"PB and Lady Rainicorn development; major reveal regarding Lady and Jake.\""
  },
  {
    "id": "S04E20",
    "season": 4,
    "episode": 20,
    "title": "\"You Made Me*\"",
    "status": "\"required\"",
    "reason": "\"Lemongrab plot development; begins his dark arc.\""
  },
  {
    "id": "S04E21",
    "season": 4,
    "episode": 21,
    "title": "\"Who Would Win\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S04E22",
    "season": 4,
    "episode": 22,
    "title": "\"Ignition Point*\"",
    "status": "\"recommended\"",
    "reason": "\"Flame Princess and Flame Kingdom political subplot.\""
  },
  {
    "id": "S04E23",
    "season": 4,
    "episode": 23,
    "title": "\"The Hard Easy\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S04E24",
    "season": 4,
    "episode": 24,
    "title": "\"Reign of Gunters\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S04E25",
    "season": 4,
    "episode": 25,
    "title": "\"I Remember You\"",
    "status": "\"required\"",
    "reason": "\"Marceline and Ice King plot; crucial backstory for Simon and Marcy.\""
  },
  {
    "id": "S04E26",
    "season": 4,
    "episode": 26,
    "title": "\"The Lich Pt.1\"",
    "status": "\"required\"",
    "reason": "\"Lich plotline; major season cliffhanger.\""
  },
  {
    "id": "S05E01",
    "season": 5,
    "episode": 1,
    "title": "\"Finn The Human\"",
    "status": "\"required\"",
    "reason": "\"Lich plot and Farmworld timeline.\""
  },
  {
    "id": "S05E02",
    "season": 5,
    "episode": 2,
    "title": "\"Jake The Dog\"",
    "status": "\"required\"",
    "reason": "\"Lich plot and Farmworld resolution.\""
  },
  {
    "id": "S05E03",
    "season": 5,
    "episode": 3,
    "title": "\"Five More Short Graybles\"",
    "status": "\"recommended\"",
    "reason": "\"More glimpses into the far future of Ooo.\""
  },
  {
    "id": "S05E04",
    "season": 5,
    "episode": 4,
    "title": "\"Up a Tree\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S05E05",
    "season": 5,
    "episode": 5,
    "title": "\"All the Little People\"",
    "status": "\"recommended\"",
    "reason": "\"Disturbing and memorable episode focusing on control.\""
  },
  {
    "id": "S05E06",
    "season": 5,
    "episode": 6,
    "title": "\"Jake the Dad\"",
    "status": "\"required\"",
    "reason": "\"Jake and Lady Rainicorn plot; Jake adjusts to parenthood.\""
  },
  {
    "id": "S05E07",
    "season": 5,
    "episode": 7,
    "title": "\"Davey\"",
    "status": "\"recommended\"",
    "reason": "\"Great Finn characterization as he hides his identity.\""
  },
  {
    "id": "S05E08",
    "season": 5,
    "episode": 8,
    "title": "\"Mystery Dungeon\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S05E09",
    "season": 5,
    "episode": 9,
    "title": "\"All Your Fault*\"",
    "status": "\"required\"",
    "reason": "\"Lemongrab plot progression.\""
  },
  {
    "id": "S05E10",
    "season": 5,
    "episode": 10,
    "title": "\"Little Dude\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S05E11",
    "season": 5,
    "episode": 11,
    "title": "\"Bad Little Boy*\"",
    "status": "\"recommended\"",
    "reason": "\"Fionna and Cake subplot; highlights Marceline and Ice King's dynamic.\""
  },
  {
    "id": "S05E12",
    "season": 5,
    "episode": 12,
    "title": "\"Vault of Bones*\"",
    "status": "\"required\"",
    "reason": "\"Flame Princess plot and dungeon crawling.\""
  },
  {
    "id": "S05E13",
    "season": 5,
    "episode": 13,
    "title": "\"The Great Birdman\"",
    "status": "\"recommended\"",
    "reason": "\"Return of the Spanking Goblin King.\""
  },
  {
    "id": "S05E14",
    "season": 5,
    "episode": 14,
    "title": "\"Simon and Marcy\"",
    "status": "\"required\"",
    "reason": "\"Simon and Marcy backstory post-Mushroom War.\""
  },
  {
    "id": "S05E15",
    "season": 5,
    "episode": 15,
    "title": "\"A Glitch is a Glitch\"",
    "status": "\"recommended\"",
    "reason": "\"Unique CGI art-style episode.\""
  },
  {
    "id": "S05E16",
    "season": 5,
    "episode": 16,
    "title": "\"Puhoy*\"",
    "status": "\"required\"",
    "reason": "\"Flame Princess plot offshoot; pillow world adventure featuring the first appearance of GOLB.\""
  },
  {
    "id": "S05E17",
    "season": 5,
    "episode": 17,
    "title": "\"BMO Lost\"",
    "status": "\"recommended\"",
    "reason": "\"Great BMO character development.\""
  },
  {
    "id": "S05E18",
    "season": 5,
    "episode": 18,
    "title": "\"Princess Potluck\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S05E19",
    "season": 5,
    "episode": 19,
    "title": "\"James Baxter the Horse**\"",
    "status": "\"recommended\"",
    "reason": "\"Introduces James Baxter; features unique guest animation.\""
  },
  {
    "id": "S05E20",
    "season": 5,
    "episode": 20,
    "title": "\"Shh!\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S05E21",
    "season": 5,
    "episode": 21,
    "title": "\"The Suitor*\"",
    "status": "\"required\"",
    "reason": "\"PB character development and Candy Kingdom dynamics.\""
  },
  {
    "id": "S05E22",
    "season": 5,
    "episode": 22,
    "title": "\"The Party's Over\"",
    "status": "\"recommended\"",
    "reason": "\"Great Ice King character focus.\""
  },
  {
    "id": "S05E23",
    "season": 5,
    "episode": 23,
    "title": "\"One Last Job\"",
    "status": "\"required\"",
    "reason": "\"Explores Jake's criminal past and his relationship with his kids.\""
  },
  {
    "id": "S05E24",
    "season": 5,
    "episode": 24,
    "title": "\"Another Five More Short Graybles*\"",
    "status": "\"recommended\"",
    "reason": "\"Graybles format; contains subtle foreshadowing elements.\""
  },
  {
    "id": "S05E25",
    "season": 5,
    "episode": 25,
    "title": "\"Candy Streets\"",
    "status": "\"recommended\"",
    "reason": "\"Humorous detective-themed episode.\""
  },
  {
    "id": "S05E26",
    "season": 5,
    "episode": 26,
    "title": "\"Wizards Only",
    "status": "Fools\"",
    "reason": "\"Recommended\" |  \"PB's stance on magic vs. science.\""
  },
  {
    "id": "S05E27",
    "season": 5,
    "episode": 27,
    "title": "\"Jake Suit\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S05E28",
    "season": 5,
    "episode": 28,
    "title": "\"Be More\"",
    "status": "\"required\"",
    "reason": "\"BMO and MO factory backstory.\""
  },
  {
    "id": "S05E29",
    "season": 5,
    "episode": 29,
    "title": "\"Sky Witch\"",
    "status": "\"required\"",
    "reason": "\"Introduces Maja the Sky Witch; PB and Marceline relationship development.\""
  },
  {
    "id": "S05E30",
    "season": 5,
    "episode": 30,
    "title": "\"Frost & Fire\"",
    "status": "\"required\"",
    "reason": "\"Flame Princess plot; major turning point in Finn's relationship.\""
  },
  {
    "id": "S05E31",
    "season": 5,
    "episode": 31,
    "title": "\"Too Old\"",
    "status": "\"required\"",
    "reason": "\"Finn moves on from PB; advances the Lemongrab plot and introduces Lemonhope.\""
  },
  {
    "id": "S05E32",
    "season": 5,
    "episode": 32,
    "title": "\"Earth and Water*\"",
    "status": "\"required\"",
    "reason": "\"Flame Princess plot; resolves the Flame Kingdom leadership transition.\""
  },
  {
    "id": "S05E33",
    "season": 5,
    "episode": 33,
    "title": "\"Time Sandwich\"",
    "status": "\"recommended\"",
    "reason": "\"Fun multi-character ensemble episode.\""
  },
  {
    "id": "S05E34",
    "season": 5,
    "episode": 34,
    "title": "\"The Vault\"",
    "status": "\"required\"",
    "reason": "\"Explores Shoko |  PB's past |  and Finn's previous incarnation.\""
  },
  {
    "id": "S05E35",
    "season": 5,
    "episode": 35,
    "title": "\"Love Games\"",
    "status": "\"recommended\"",
    "reason": "\"Finn's post-breakup depression.\""
  },
  {
    "id": "S05E36",
    "season": 5,
    "episode": 36,
    "title": "\"Dungeon Train\"",
    "status": "\"recommended\"",
    "reason": "\"Finn's coping mechanisms via endless grinding.\""
  },
  {
    "id": "S05E37",
    "season": 5,
    "episode": 37,
    "title": "\"Box Prince\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S05E38",
    "season": 5,
    "episode": 38,
    "title": "\"Red Starved*\"",
    "status": "\"recommended\"",
    "reason": "\"Insight into Marceline and PB's relationship; reveals Finn's red-green colorblindness.\""
  },
  {
    "id": "S05E39",
    "season": 5,
    "episode": 39,
    "title": "\"We Fixed a Truck\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S05E40",
    "season": 5,
    "episode": 40,
    "title": "\"Play Date\"",
    "status": "\"required\"",
    "reason": "\"Finn character development; introduces the friendship of Ice King and Life Giving Magus.\""
  },
  {
    "id": "S05E41",
    "season": 5,
    "episode": 41,
    "title": "\"The Pit\"",
    "status": "\"required\"",
    "reason": "\"Finn character development; continues the rescue of Jake.\""
  },
  {
    "id": "S05E42",
    "season": 5,
    "episode": 42,
    "title": "\"James\"",
    "status": "\"recommended\"",
    "reason": "\"Examines Princess Bubblegum's cold moral pragmatism.\""
  },
  {
    "id": "S05E43",
    "season": 5,
    "episode": 43,
    "title": "\"Root Beer Guy*\"",
    "status": "\"required\"",
    "reason": "\"Fleshes out Candy Kingdom life; introduces Root Beer Guy as a character.\""
  },
  {
    "id": "S05E44",
    "season": 5,
    "episode": 44,
    "title": "\"Apple Wedding\"",
    "status": "\"required\"",
    "reason": "\"Introduces the King of Ooo; Tree Trunks and Mr. Pig's wedding.\""
  },
  {
    "id": "S05E45",
    "season": 5,
    "episode": 45,
    "title": "\"Blade of Grass\"",
    "status": "\"required\"",
    "reason": "\"Finn character development; introduces the Grass Sword.\""
  },
  {
    "id": "S05E46",
    "season": 5,
    "episode": 46,
    "title": "\"Rattleballs\"",
    "status": "\"required\"",
    "reason": "\"Finn character development; explores PB's history with the early Candy Kingdom protectors.\""
  },
  {
    "id": "S05E47",
    "season": 5,
    "episode": 47,
    "title": "\"The Red Throne*\"",
    "status": "\"required\"",
    "reason": "\"Flame Princess plot; Flame King tries to retake the throne.\""
  },
  {
    "id": "S05E48",
    "season": 5,
    "episode": 48,
    "title": "\"Betty\"",
    "status": "\"required\"",
    "reason": "\"Ice King plot; introduces Simon's fiancee Betty into the present day.\""
  },
  {
    "id": "S05E49",
    "season": 5,
    "episode": 49,
    "title": "\"Bad Timing\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S05E50",
    "season": 5,
    "episode": 50,
    "title": "\"Lemonhope Pt.1\"",
    "status": "\"required\"",
    "reason": "\"Part one of Lemonhope's destiny and quest for freedom.\""
  },
  {
    "id": "S05E51",
    "season": 5,
    "episode": 51,
    "title": "\"Lemonhope Pt.2\"",
    "status": "\"required\"",
    "reason": "\"Part two of Lemonhope's story and the resolution of the Lemon Kingdom.\""
  },
  {
    "id": "S05E52",
    "season": 5,
    "episode": 52,
    "title": "\"Billy’s Bucket List*\"",
    "status": "\"required\"",
    "reason": "\"Introduces the plot regarding Finn's biological father.\""
  },
  {
    "id": "S06E01",
    "season": 6,
    "episode": 1,
    "title": "\"Wake Up\"",
    "status": "\"required\"",
    "reason": "\"Finn's Dad plot; Prismo's plan.\""
  },
  {
    "id": "S06E02",
    "season": 6,
    "episode": 2,
    "title": "\"Escape from the Citadel\"",
    "status": "\"required\"",
    "reason": "\"Finn's Dad plot; major status-quo shift for Finn's arm.\""
  },
  {
    "id": "S06E03",
    "season": 6,
    "episode": 3,
    "title": "\"James II\"",
    "status": "\"recommended\"",
    "reason": "\"Sequel to James.\""
  },
  {
    "id": "S06E04",
    "season": 6,
    "episode": 4,
    "title": "\"The Tower\"",
    "status": "\"required\"",
    "reason": "\"Finn character development; dealing with the loss of his arm.\""
  },
  {
    "id": "S06E05",
    "season": 6,
    "episode": 5,
    "title": "\"Sad Face\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S06E06",
    "season": 6,
    "episode": 6,
    "title": "\"Breezy\"",
    "status": "\"required\"",
    "reason": "\"Finn character development; regeneration of his arm and emotional recovery.\""
  },
  {
    "id": "S06E07",
    "season": 6,
    "episode": 7,
    "title": "\"Food Chain\"",
    "status": "\"filler\"",
    "reason": "\"A highly controversial non-canonical guest-animated episode.\""
  },
  {
    "id": "S06E08",
    "season": 6,
    "episode": 8,
    "title": "\"Furniture & Meat\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S06E09",
    "season": 6,
    "episode": 9,
    "title": "\"The Prince Who Wanted Everything\"",
    "status": "\"recommended\"",
    "reason": "\"LSP genderswap fanfiction.\""
  },
  {
    "id": "S06E10",
    "season": 6,
    "episode": 10,
    "title": "\"Something Big*\"",
    "status": "\"required\"",
    "reason": "\"Maja and APTWE development; ancient conflict in the Candy Kingdom.\""
  },
  {
    "id": "S06E11",
    "season": 6,
    "episode": 11,
    "title": "\"Little Brother\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S06E12",
    "season": 6,
    "episode": 12,
    "title": "\"Ocarina\"",
    "status": "\"required\"",
    "reason": "\"Focuses on Jake's son Kim Kil Whan purchasing the Treehouse.\""
  },
  {
    "id": "S06E13",
    "season": 6,
    "episode": 13,
    "title": "\"Thanks for the Crabapples",
    "status": "Giuseppe\"",
    "reason": "\"Filler\" |  \"Filler episode.\""
  },
  {
    "id": "S06E14",
    "season": 6,
    "episode": 14,
    "title": "\"Princess Day\"",
    "status": "\"recommended\"",
    "reason": "\"Marceline and LSP team up.\""
  },
  {
    "id": "S06E15",
    "season": 6,
    "episode": 15,
    "title": "\"Nemesis\"",
    "status": "\"recommended\"",
    "reason": "\"Introduces Peace Master; Peppermint Butler rivalry.\""
  },
  {
    "id": "S06E16",
    "season": 6,
    "episode": 16,
    "title": "\"Joshua & Margaret Investigations\"",
    "status": "\"required\"",
    "reason": "\"Jake's birth backstory and parents' investigation days.\""
  },
  {
    "id": "S06E17",
    "season": 6,
    "episode": 17,
    "title": "\"Ghost Fly\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S06E18",
    "season": 6,
    "episode": 18,
    "title": "\"Everything's Jake\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S06E19",
    "season": 6,
    "episode": 19,
    "title": "\"Is That You?\"",
    "status": "\"required\"",
    "reason": "\"Prismo plot; resurrection of Prismo and origin of the Finn Sword.\""
  },
  {
    "id": "S06E20",
    "season": 6,
    "episode": 20,
    "title": "\"Jake the Brick\"",
    "status": "\"recommended\"",
    "reason": "\"Critically acclaimed |  quiet episode focusing on Jake being a brick.\""
  },
  {
    "id": "S06E21",
    "season": 6,
    "episode": 21,
    "title": "\"Dentist\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S06E22",
    "season": 6,
    "episode": 22,
    "title": "\"The Cooler*\"",
    "status": "\"required\"",
    "reason": "\"Flame Princess and PB plot; reveals PB's surveillance network.\""
  },
  {
    "id": "S06E23",
    "season": 6,
    "episode": 23,
    "title": "\"The Pajama War\"",
    "status": "\"recommended\"",
    "reason": "\"Finn and PB character development.\""
  },
  {
    "id": "S06E24",
    "season": 6,
    "episode": 24,
    "title": "\"Evergreen\"",
    "status": "\"required\"",
    "reason": "\"Ice King crown backstory; prehistoric epoch of the elementals.\""
  },
  {
    "id": "S06E25",
    "season": 6,
    "episode": 25,
    "title": "\"Astral Plane\"",
    "status": "\"recommended\"",
    "reason": "\"Lore setup with the Catalyst Comet |  Grob Gob Glob Grod |  and Martin.\""
  },
  {
    "id": "S06E26",
    "season": 6,
    "episode": 26,
    "title": "\"Gold Stars\"",
    "status": "\"recommended\"",
    "reason": "\"Lich plot; Sweet Pea faces the King of Ooo.\""
  },
  {
    "id": "S06E27",
    "season": 6,
    "episode": 27,
    "title": "\"The Visitor\"",
    "status": "\"required\"",
    "reason": "\"Finn's Dad plot; Martin's arrival in Ooo.\""
  },
  {
    "id": "S06E28",
    "season": 6,
    "episode": 28,
    "title": "\"The Mountain*\"",
    "status": "\"recommended\"",
    "reason": "\"Lemongrab existential characterization.\""
  },
  {
    "id": "S06E29",
    "season": 6,
    "episode": 29,
    "title": "\"Dark Purple*\"",
    "status": "\"filler\"",
    "reason": "\"Susan Strong plot; Super Porp factory investigation.\""
  },
  {
    "id": "S06E30",
    "season": 6,
    "episode": 30,
    "title": "\"The Diary\"",
    "status": "\"required\"",
    "reason": "\"Focuses on Jake's son TV solving a mystery.\""
  },
  {
    "id": "S06E31",
    "season": 6,
    "episode": 31,
    "title": "\"Walnuts & Rain\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S06E32",
    "season": 6,
    "episode": 32,
    "title": "\"Friends Forever\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S06E33",
    "season": 6,
    "episode": 33,
    "title": "\"Jermaine*\"",
    "status": "\"required\"",
    "reason": "\"Finn and Jake family development; formal introduction of their brother Jermaine.\""
  },
  {
    "id": "S06E34",
    "season": 6,
    "episode": 34,
    "title": "\"Chips & Ice Cream\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S06E35",
    "season": 6,
    "episode": 35,
    "title": "\"Graybles 1000+*\"",
    "status": "\"recommended\"",
    "reason": "\"Shows major hints to the far future of Ooo.\""
  },
  {
    "id": "S06E36",
    "season": 6,
    "episode": 36,
    "title": "\"Hoots\"",
    "status": "\"required\"",
    "reason": "\"Cosmic Owl development; hints at Gunter's true identity.\""
  },
  {
    "id": "S06E37",
    "season": 6,
    "episode": 37,
    "title": "\"Water Park Prank\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S06E38",
    "season": 6,
    "episode": 38,
    "title": "\"You Forgot Your Floaties\"",
    "status": "\"required\"",
    "reason": "\"Magic Man plot; Betty's transformation.\""
  },
  {
    "id": "S06E39",
    "season": 6,
    "episode": 39,
    "title": "\"Be Sweet*\"",
    "status": "\"recommended\"",
    "reason": "\"Hint for the Catalyst Comet; LSP babysits Sweet Pea.\""
  },
  {
    "id": "S06E40",
    "season": 6,
    "episode": 40,
    "title": "\"Orgalorg\"",
    "status": "\"required\"",
    "reason": "\"Introduces the ancient entity Orgalorg.\""
  },
  {
    "id": "S06E41",
    "season": 6,
    "episode": 41,
    "title": "\"On the Lem\"",
    "status": "\"recommended\"",
    "reason": "\"Finn's Dad plot; Martin's sci-fi adventures.\""
  },
  {
    "id": "S06E42",
    "season": 6,
    "episode": 42,
    "title": "\"Hot Diggity Doom\"",
    "status": "\"required\"",
    "reason": "\"Election in the Candy Kingdom; King of Ooo takes over.\""
  },
  {
    "id": "S06E43",
    "season": 6,
    "episode": 43,
    "title": "\"The Comet\"",
    "status": "\"required\"",
    "reason": "\"Catalyst Comet climax; resolves Martin's arc and Orgalorg's threat.\""
  },
  {
    "id": "S07E01",
    "season": 7,
    "episode": 1,
    "title": "\"Bonnie & Neddy\"",
    "status": "\"required\"",
    "reason": "\"King of Ooo; Candy Kingdom; PB's brother Neddy.\""
  },
  {
    "id": "S07E02",
    "season": 7,
    "episode": 2,
    "title": "\"Varmints\"",
    "status": "\"required\"",
    "reason": "\"PB and Marceline relationship development and background story.\""
  },
  {
    "id": "S07E03",
    "season": 7,
    "episode": 3,
    "title": "\"Cherry Cream Soda*\"",
    "status": "\"recommended\"",
    "reason": "\"Sequel to Root Beer Guy.\""
  },
  {
    "id": "S07E04",
    "season": 7,
    "episode": 4,
    "title": "\"Mama Said*\"",
    "status": "\"filler\"",
    "reason": "\"Canyon returns.\""
  },
  {
    "id": "S07E05",
    "season": 7,
    "episode": 5,
    "title": "\"Football*\"",
    "status": "\"filler\"",
    "reason": "\"BMO and Football.\""
  },
  {
    "id": "S07E06",
    "season": 7,
    "episode": 6,
    "title": "\"Marceline The Vampire Queen (1)\"",
    "status": "\"required\"",
    "reason": "\"Stakes Part 1: Marceline backstory and plot.\""
  },
  {
    "id": "S07E07",
    "season": 7,
    "episode": 7,
    "title": "\"Everything Stays (2)\"",
    "status": "\"required\"",
    "reason": "\"Stakes Part 2: Marceline backstory and plot.\""
  },
  {
    "id": "S07E08",
    "season": 7,
    "episode": 8,
    "title": "\"Vamps About (3)\"",
    "status": "\"required\"",
    "reason": "\"Stakes Part 3: Marceline backstory and plot.\""
  },
  {
    "id": "S07E09",
    "season": 7,
    "episode": 9,
    "title": "\"Empress Eyes (4)\"",
    "status": "\"required\"",
    "reason": "\"Stakes Part 4: Marceline backstory and plot.\""
  },
  {
    "id": "S07E10",
    "season": 7,
    "episode": 10,
    "title": "\"May I Come In? (5)\"",
    "status": "\"required\"",
    "reason": "\"Stakes Part 5: Marceline backstory and plot.\""
  },
  {
    "id": "S07E11",
    "season": 7,
    "episode": 11,
    "title": "\"Take Her Back (6)\"",
    "status": "\"required\"",
    "reason": "\"Stakes Part 6: Marceline backstory and plot.\""
  },
  {
    "id": "S07E12",
    "season": 7,
    "episode": 12,
    "title": "\"Checkmate (7)\"",
    "status": "\"required\"",
    "reason": "\"Stakes Part 7: Marceline backstory and plot.\""
  },
  {
    "id": "S07E13",
    "season": 7,
    "episode": 13,
    "title": "\"The Dark Cloud (8)\"",
    "status": "\"required\"",
    "reason": "\"Stakes Part 8: Marceline backstory and plot.\""
  },
  {
    "id": "S07E14",
    "season": 7,
    "episode": 14,
    "title": "\"The More You Moe (1)\"",
    "status": "\"required\"",
    "reason": "\"MOs backstory |  part 1.\""
  },
  {
    "id": "S07E15",
    "season": 7,
    "episode": 15,
    "title": "\"The Moe You Know (2)\"",
    "status": "\"required\"",
    "reason": "\"MOs backstory |  part 2.\""
  },
  {
    "id": "S07E16",
    "season": 7,
    "episode": 16,
    "title": "\"Summer Showers*\"",
    "status": "\"required\"",
    "reason": "\"Viola story.\""
  },
  {
    "id": "S07E17",
    "season": 7,
    "episode": 17,
    "title": "\"Angel Face\"",
    "status": "\"filler\"",
    "reason": "\"BMO plays cowboy.\""
  },
  {
    "id": "S07E18",
    "season": 7,
    "episode": 18,
    "title": "\"President Porpoise is Missing\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S07E19",
    "season": 7,
    "episode": 19,
    "title": "\"Blank Eyed Girls\"",
    "status": "\"filler\"",
    "reason": "\"Filler episode.\""
  },
  {
    "id": "S07E20",
    "season": 7,
    "episode": 20,
    "title": "\"Bad Jubies\"",
    "status": "\"recommended\"",
    "reason": "\"Stop-motion guest animated episode.\""
  },
  {
    "id": "S07E21",
    "season": 7,
    "episode": 21,
    "title": "\"King's Ransom\"",
    "status": "\"required\"",
    "reason": "\"Ice King crown quest; Betty and Gunter.\""
  },
  {
    "id": "S07E22",
    "season": 7,
    "episode": 22,
    "title": "\"Scamps\"",
    "status": "\"filler\"",
    "reason": "\"King of Ooo reform attempt.\""
  },
  {
    "id": "S07E23",
    "season": 7,
    "episode": 23,
    "title": "\"Crossover\"",
    "status": "\"required\"",
    "reason": "\"Farmworld resolution; Lich and Ice Finn.\""
  },
  {
    "id": "S07E24",
    "season": 7,
    "episode": 24,
    "title": "\"Hall of Egress**\"",
    "status": "\"required\"",
    "reason": "\"Psychological puzzle episode; highly acclaimed.\""
  },
  {
    "id": "S07E25",
    "season": 7,
    "episode": 25,
    "title": "\"Flute Spell*\"",
    "status": "\"required\"",
    "reason": "\"Huntress Wizard relationship development.\""
  },
  {
    "id": "S07E26",
    "season": 7,
    "episode": 26,
    "title": "\"The Thin Yellow Line**\"",
    "status": "\"filler\"",
    "reason": "\"Banana Guard subculture; PB character development.\""
  },
  {
    "id": "S08E01",
    "season": 8,
    "episode": 1,
    "title": "\"Broke His Crown\"",
    "status": "\"required\"",
    "reason": "\"Simon's crown backstory; Betty |  PB |  and Marceline.\""
  },
  {
    "id": "S08E02",
    "season": 8,
    "episode": 2,
    "title": "\"Don't Look*\"",
    "status": "\"recommended\"",
    "reason": "\"How Finn perceives others; psychological insight.\""
  },
  {
    "id": "S08E03",
    "season": 8,
    "episode": 3,
    "title": "\"Beyond the Grotto\"",
    "status": "\"filler\"",
    "reason": "\"Guest animated portal episode.\""
  },
  {
    "id": "S08E04",
    "season": 8,
    "episode": 4,
    "title": "\"Lady Rainicorn of the Crystal Dimension*\"",
    "status": "\"required\"",
    "reason": "\"Lore on Rainicorns and TV's development.\""
  },
  {
    "id": "S08E05",
    "season": 8,
    "episode": 5,
    "title": "\"I Am a Sword\"",
    "status": "\"required\"",
    "reason": "\"Finn Sword development.\""
  },
  {
    "id": "S08E06",
    "season": 8,
    "episode": 6,
    "title": "\"Bun Bun*\"",
    "status": "\"filler\"",
    "reason": "\"Bun Bun introduced; Flame King update.\""
  },
  {
    "id": "S08E07",
    "season": 8,
    "episode": 7,
    "title": "\"Normal Man\"",
    "status": "\"required\"",
    "reason": "\"Magic Man / Normal Man and Mars plot.\""
  },
  {
    "id": "S08E08",
    "season": 8,
    "episode": 8,
    "title": "\"Elemental\"",
    "status": "\"required\"",
    "reason": "\"Patience St. Pim introduction; lore on Elementals.\""
  },
  {
    "id": "S08E09",
    "season": 8,
    "episode": 9,
    "title": "\"Five Short Tables\"",
    "status": "\"recommended\"",
    "reason": "\"Genderswap Grayble variant.\""
  },
  {
    "id": "S08E10",
    "season": 8,
    "episode": 10,
    "title": "\"The Music Hole\"",
    "status": "\"required\"",
    "reason": "\"Finn Sword aftermath; music contest.\""
  },
  {
    "id": "S08E11",
    "season": 8,
    "episode": 11,
    "title": "\"Daddy-Daughter Card Wars*\"",
    "status": "\"required\"",
    "reason": "\"Card Wars follow-up; development of Jake and his daughter Charlie.\""
  },
  {
    "id": "S08E12",
    "season": 8,
    "episode": 12,
    "title": "\"Pre-boot\"",
    "status": "\"required\"",
    "reason": "\"Susan development; Dr. Gross.\""
  },
  {
    "id": "S08E13",
    "season": 8,
    "episode": 13,
    "title": "\"Reboot\"",
    "status": "\"required\"",
    "reason": "\"Susan development; clash of swords.\""
  },
  {
    "id": "S08E14",
    "season": 8,
    "episode": 14,
    "title": "\"Two Swords\"",
    "status": "\"required\"",
    "reason": "\"Grass Finn development; Fern's origin.\""
  },
  {
    "id": "S08E15",
    "season": 8,
    "episode": 15,
    "title": "\"Do No Harm\"",
    "status": "\"recommended\"",
    "reason": "\"Fern the Human adjusting to life.\""
  },
  {
    "id": "S08E16",
    "season": 8,
    "episode": 16,
    "title": "\"Wheels\"",
    "status": "\"required\"",
    "reason": "\"Jake's granddaughter Bronwyn and family dynamics.\""
  },
  {
    "id": "S08E17",
    "season": 8,
    "episode": 17,
    "title": "\"High Strangeness\"",
    "status": "\"recommended\"",
    "reason": "\"Tree Trunks' space family and PB's space program.\""
  },
  {
    "id": "S08E18",
    "season": 8,
    "episode": 18,
    "title": "\"Horse and Ball**\"",
    "status": "\"filler\"",
    "reason": "\"James Baxter returns.\""
  },
  {
    "id": "S08E19",
    "season": 8,
    "episode": 19,
    "title": "\"Jelly Beans Have Power\"",
    "status": "\"required\"",
    "reason": "\"PB's elemental powers wake up.\""
  },
  {
    "id": "S08E20",
    "season": 8,
    "episode": 20,
    "title": "\"Islands Part 1: The Invitation\"",
    "status": "\"required\"",
    "reason": "\"Islands Miniseries: Susan Strong and Humans backstory.\""
  },
  {
    "id": "S08E21",
    "season": 8,
    "episode": 21,
    "title": "\"Islands Part 2: Whipple the Happy Dragon*\"",
    "status": "\"required\"",
    "reason": "\"Islands Miniseries: Susan Strong and Humans backstory.\""
  },
  {
    "id": "S08E22",
    "season": 8,
    "episode": 22,
    "title": "\"Islands Part 3: Mysterious Island\"",
    "status": "\"required\"",
    "reason": "\"Islands Miniseries: Susan Strong and Humans backstory.\""
  },
  {
    "id": "S08E23",
    "season": 8,
    "episode": 23,
    "title": "\"Islands Part 4: Imaginary Resources\"",
    "status": "\"required\"",
    "reason": "\"Islands Miniseries: Susan Strong and Humans backstory.\""
  },
  {
    "id": "S08E24",
    "season": 8,
    "episode": 24,
    "title": "\"Islands Part 5: Hide and Seek\"",
    "status": "\"required\"",
    "reason": "\"Islands Miniseries: Susan Strong and Humans backstory.\""
  },
  {
    "id": "S08E25",
    "season": 8,
    "episode": 25,
    "title": "\"Islands Part 6: Min & Marty\"",
    "status": "\"required\"",
    "reason": "\"Islands Miniseries: Susan Strong and Humans backstory.\""
  },
  {
    "id": "S08E26",
    "season": 8,
    "episode": 26,
    "title": "\"Islands Part 7: Helpers\"",
    "status": "\"required\"",
    "reason": "\"Islands Miniseries: Susan Strong and Humans backstory.\""
  },
  {
    "id": "S08E27",
    "season": 8,
    "episode": 27,
    "title": "\"Islands Part 8: The Light Cloud\"",
    "status": "\"required\"",
    "reason": "\"Islands Miniseries: Susan Strong and Humans backstory.\""
  },
  {
    "id": "S09E01",
    "season": 9,
    "episode": 1,
    "title": "\"Orb\"",
    "status": "\"required\"",
    "reason": "\"Bridges Islands and Elements; dreamscape sequences.\""
  },
  {
    "id": "S09E02",
    "season": 9,
    "episode": 2,
    "title": "\"Elements Part 1: Skyhooks\"",
    "status": "\"required\"",
    "reason": "\"Elements Miniseries: Changes in Ooo during absence.\""
  },
  {
    "id": "S09E03",
    "season": 9,
    "episode": 3,
    "title": "\"Elements Part 2: Bespoken For\"",
    "status": "\"required\"",
    "reason": "\"Elements Miniseries: Changes in Ooo during absence.\""
  },
  {
    "id": "S09E04",
    "season": 9,
    "episode": 4,
    "title": "\"Elements Part 3: Winter Light\"",
    "status": "\"required\"",
    "reason": "\"Elements Miniseries: Changes in Ooo during absence.\""
  },
  {
    "id": "S09E05",
    "season": 9,
    "episode": 5,
    "title": "\"Elements Part 4: Cloudy\"",
    "status": "\"required\"",
    "reason": "\"Elements Miniseries: Changes in Ooo during absence.\""
  },
  {
    "id": "S09E06",
    "season": 9,
    "episode": 6,
    "title": "\"Elements Part 5: Slime Central\"",
    "status": "\"required\"",
    "reason": "\"Elements Miniseries: Changes in Ooo during absence.\""
  },
  {
    "id": "S09E07",
    "season": 9,
    "episode": 7,
    "title": "\"Elements Part 6: Happy Warrior\"",
    "status": "\"required\"",
    "reason": "\"Elements Miniseries: Changes in Ooo during absence.\""
  },
  {
    "id": "S09E08",
    "season": 9,
    "episode": 8,
    "title": "\"Elements Part 7: Hero Heart\"",
    "status": "\"required\"",
    "reason": "\"Elements Miniseries: Changes in Ooo during absence.\""
  },
  {
    "id": "S09E09",
    "season": 9,
    "episode": 9,
    "title": "\"Elements Part 8: Skyhooks II\"",
    "status": "\"required\"",
    "reason": "\"Elements Miniseries: Changes in Ooo during absence.\""
  },
  {
    "id": "S09E10",
    "season": 9,
    "episode": 10,
    "title": "\"Abstract\"",
    "status": "\"required\"",
    "reason": "\"Jake's form change and acceptance.\""
  },
  {
    "id": "S09E11",
    "season": 9,
    "episode": 11,
    "title": "\"Ketchup*\"",
    "status": "\"recommended\"",
    "reason": "\"Marceline and BMO tell stories; minor backstory.\""
  },
  {
    "id": "S09E12",
    "season": 9,
    "episode": 12,
    "title": "\"Fionna and Cake and Fionna**\"",
    "status": "\"recommended\"",
    "reason": "\"Fionna and Cake plot exploration.\""
  },
  {
    "id": "S09E13",
    "season": 9,
    "episode": 13,
    "title": "\"Whispers\"",
    "status": "\"required\"",
    "reason": "\"Sweet Pea confronts the Lich's whispers.\""
  },
  {
    "id": "S09E14",
    "season": 9,
    "episode": 14,
    "title": "\"Three Buckets\"",
    "status": "\"required\"",
    "reason": "\"Climax of Fern the Human's arc.\""
  },
  {
    "id": "S10E01",
    "season": 10,
    "episode": 1,
    "title": "\"The Wild Hunt*\"",
    "status": "\"required\"",
    "reason": "\"Gumbald plot setup; Finn's trauma.\""
  },
  {
    "id": "S10E02",
    "season": 10,
    "episode": 2,
    "title": "\"Always BMO Closing*\"",
    "status": "\"required\"",
    "reason": "\"Gumbald plot; BMO salesmanship.\""
  },
  {
    "id": "S10E03",
    "season": 10,
    "episode": 3,
    "title": "\"Son of Rap Bear**\"",
    "status": "\"recommended\"",
    "reason": "\"Flame Princess arc resolution.\""
  },
  {
    "id": "S10E04",
    "season": 10,
    "episode": 4,
    "title": "\"Bonnibel Bubblegum\"",
    "status": "\"required\"",
    "reason": "\"Gumbald backstory; early Candy Kingdom.\""
  },
  {
    "id": "S10E05",
    "season": 10,
    "episode": 5,
    "title": "\"Seventeen\"",
    "status": "\"required\"",
    "reason": "\"Fern and Gumbald plot; Finn's 17th birthday.\""
  },
  {
    "id": "S10E06",
    "season": 10,
    "episode": 6,
    "title": "\"Ring of Fire**\"",
    "status": "\"recommended\"",
    "reason": "\"Tree Trunks backstory and romance.\""
  },
  {
    "id": "S10E07",
    "season": 10,
    "episode": 7,
    "title": "\"Marcy & Hunson\"",
    "status": "\"required\"",
    "reason": "\"Marceline and her father.\""
  },
  {
    "id": "S10E08",
    "season": 10,
    "episode": 8,
    "title": "\"The First Investigation*\"",
    "status": "\"required\"",
    "reason": "\"Jake development; Joshua and Margaret's old office.\""
  },
  {
    "id": "S10E09",
    "season": 10,
    "episode": 9,
    "title": "\"Blenanas\"",
    "status": "\"filler\"",
    "reason": "\"Finn and BMO make a funny zine.\""
  },
  {
    "id": "S10E10",
    "season": 10,
    "episode": 10,
    "title": "\"Jake the Starchild\"",
    "status": "\"required\"",
    "reason": "\"Jake's alien heritage.\""
  },
  {
    "id": "S10E11",
    "season": 10,
    "episode": 11,
    "title": "\"Temple of Mars\"",
    "status": "\"required\"",
    "reason": "\"Betty and Jermaine on Mars.\""
  },
  {
    "id": "S10E12",
    "season": 10,
    "episode": 12,
    "title": "\"Gumbaldia\"",
    "status": "\"required\"",
    "reason": "\"Gumbald's preparations for war.\""
  },
  {
    "id": "S10E13",
    "season": 10,
    "episode": 13,
    "title": "\"Come Along with Me\"",
    "status": "\"required\"",
    "reason": "\"Series finale.\""
  }
];
