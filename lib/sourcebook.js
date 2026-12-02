// The Sourcebook — craft books behind Eve's lessons.
// Links are plain Amazon searches (no affiliate tag) so they never point at a dead
// product page or the wrong edition. If an affiliate tag is added later, add it in
// amazonSearch() only, and update the disclosure line on /sourcebook.

export function amazonSearch(query) {
  return `https://www.amazon.com/s?k=${encodeURIComponent(query)}&i=stripbooks`
}

export const SOURCEBOOK = [
  {
    id: 'start',
    label: 'Start here',
    deck: 'Friendly first reads. None of these assume you know what a slug line is.',
    books: [
      {
        title: 'On Writing: A Memoir of the Craft',
        author: 'Stephen King',
        year: 2000,
        note: "Half memoir, half toolbox. King wrote most of it before and after being hit by a van in 1999, and the advice is blunt and usable: read a lot, write a lot, cut ten percent on the second draft. It's about novels, but screenwriters steal from it constantly.",
        q: 'On Writing Stephen King',
      },
      {
        title: 'How to Tell a Story',
        author: 'The Moth (Meg Bowles, Catherine Burns, Jenifer Hixson, Sarah Austin Jenness, Kate Tellers)',
        year: 2022,
        note: "Written by the directors of The Moth, the live storytelling show. It's about true stories told out loud in ten minutes, which turns out to be a good way to learn stakes, a turn and an ending before you try them at feature length.",
        q: 'How to Tell a Story The Moth',
      },
      {
        title: 'How to Write a Movie in 21 Days',
        author: 'Viki King',
        year: 1988,
        note: "A schedule more than a theory. King walks you from idea to a finished rough draft in three weeks and tells you not to look back while you do it. Useful if your problem is finishing.",
        q: 'How to Write a Movie in 21 Days Viki King',
      },
      {
        title: "The Screenwriter's Bible",
        author: 'David Trottier',
        note: "The reference book people keep next to the keyboard. Formatting, spec-script conventions, query letters, and a long section on how scenes are laid out on the page. Buy the newest edition you can find, since format rules drift.",
        q: "The Screenwriter's Bible David Trottier",
      },
      {
        title: 'Screenplay: The Foundations of Screenwriting',
        author: 'Syd Field',
        year: 1979,
        note: "The book that put \"plot point\" and the three-act paradigm into common use. Field's page counts are more rigid than most working writers would like, but nearly every book after it is answering this one. Pair it with The Screenwriter's Workbook, which turns the ideas into exercises.",
        q: 'Syd Field Screenplay Foundations of Screenwriting',
      },
      {
        title: 'The Screenplay Outline Workbook and Logline Shortcuts',
        author: 'Naomi Beaty',
        note: "Beaty worked with Blake Snyder on Save the Cat! Goes to the Movies and now teaches and consults. The workbook is exercises and templates for getting from an idea to an outline; Logline Shortcuts covers squeezing the whole story into one sentence.",
        q: 'Naomi Beaty screenplay',
      },
    ],
  },
  {
    id: 'structure',
    label: 'Structure and story',
    deck: 'Where the frameworks in Eve come from, and the arguments between them.',
    books: [
      {
        title: 'The Art of Dramatic Writing',
        author: 'Lajos Egri',
        year: 1946,
        note: "Written for playwrights, and older than most of the films it gets applied to. Egri's case is that a story should prove a premise, and that character, not plot, drives it. Syd Field said it was the only craft book he had when he started.",
        q: 'The Art of Dramatic Writing Lajos Egri',
      },
      {
        title: 'Story: Substance, Structure, Style and the Principles of Screenwriting',
        author: 'Robert McKee',
        year: 1997,
        note: "Dense and opinionated. McKee's ideas about the gap between what a character expects and what happens, and about scenes that turn on a value, show up in half the lessons here. Read it slowly and argue back in the margins.",
        q: 'Story Robert McKee',
      },
      {
        title: "The Writer's Journey: Mythic Structure for Writers",
        author: 'Christopher Vogler',
        year: 1992,
        note: "Vogler's studio memo turned Joseph Campbell's monomyth into twelve stages a screenwriter can use. It's the source of most Hero's Journey diagrams you'll see. The archetype chapters (mentor, threshold guardian, shapeshifter) hold up better than the strict sequence.",
        q: "The Writer's Journey Christopher Vogler",
      },
      {
        title: 'The Anatomy of Story and The Anatomy of Genres',
        author: 'John Truby',
        note: "Truby replaces acts with 22 story steps and spends a lot of time on moral argument and the hero's weakness. Anatomy of Genres (2022) goes genre by genre and lists the beats each audience expects. Both are long; both reward going back to them mid-draft.",
        q: 'John Truby Anatomy of Story',
      },
      {
        title: 'Screenwriting: The Sequence Approach',
        author: 'Paul Joseph Gulino',
        year: 2004,
        note: "Frank Daniel's method, written up by one of his students: a feature is about eight sequences of ten to fifteen pages, each with its own small arc. Gulino walks through a run of well-known films this way. Of everything here, it's the most direct help with a sagging second act.",
        q: 'Screenwriting The Sequence Approach Gulino',
      },
      {
        title: "Aristotle's Poetics for Screenwriters",
        author: 'Michael Tierno',
        year: 2002,
        note: "Takes the Poetics a few lines at a time and shows each idea at work in modern films. A painless way into the oldest book on plot there is.",
        q: "Aristotle's Poetics for Screenwriters Tierno",
      },
      {
        title: "The Hero's Dilemma: Drama at the Heart of Your Story",
        author: 'Jeff Kitchen',
        note: "Kitchen, who also wrote Writing a Great Movie, builds everything around a dilemma: a protagonist stuck between two choices that are equally unacceptable. Once you look for it, you find it in most good scenes.",
        q: "The Hero's Dilemma Jeff Kitchen",
      },
      {
        title: 'Writing Blockbuster Plots',
        author: 'Martha Alderson',
        year: 2011,
        note: "Alderson's \"plot planner\" is a line that rises across a page, with scenes stuck above or below it depending on how much energy they carry. Simple, visual, and handy for novelists who think in pictures.",
        q: 'Writing Blockbuster Plots Martha Alderson',
      },
      {
        title: 'Writing Archetypal Character Arcs',
        author: 'K.M. Weiland',
        note: "The follow-up to Weiland's Creating Character Arcs. She maps six life-stage arcs (maiden, hero, queen, king, crone, mage) and their shadow versions. Good for stories about growing up or growing old.",
        q: 'Writing Archetypal Character Arcs Weiland',
      },
      {
        title: 'Secrets to Outlining a Novel',
        author: 'K. Stanley and L. Cooke',
        year: 2023,
        note: "From the founders of Fictionary, a story-editing company. A step-by-step outlining method for novelists, book two of their Write Novels That Sell series. Book three, Secrets to Writing a Series, is worth a look if you're planning more than one book.",
        q: 'Secrets to Outlining a Novel Stanley Cooke',
      },
      {
        title: 'Mastering Plot Twists',
        author: 'Jane K. Cleland',
        note: "Cleland writes the Josie Prescott antiques mysteries. The book is about planting twists so they surprise the first time and feel fair the second. Useful well outside mystery.",
        q: 'Mastering Plot Twists Jane Cleland',
      },
    ],
  },
  {
    id: 'rewrite',
    label: 'Rewriting',
    deck: 'For the draft that exists but does not work yet.',
    books: [
      {
        title: 'Making a Good Script Great',
        author: 'Linda Seger',
        year: 1987,
        note: "Seger was a script consultant before that was a common job, and this is her diagnostic checklist: setups and payoffs, subplots that echo the main plot, characters who want something concrete. Read it after a first draft, not before.",
        q: 'Making a Good Script Great Linda Seger',
      },
      {
        title: "The Screenwriter's Troubleshooter",
        author: 'Emmanuel Oberg',
        year: 2019,
        note: "Forty common script problems, each with symptoms and fixes. The second book in Oberg's Story-Type Method series, after Screenwriting Unchained. Organized so you can look up the one problem you have.",
        q: "The Screenwriter's Troubleshooter Oberg",
      },
    ],
  },
  {
    id: 'genre',
    label: 'Genre',
    deck: 'Each genre makes promises. These books spell them out.',
    books: [
      {
        title: 'Writing and Selling Your Mystery Novel',
        author: 'Hallie Ephron',
        note: "Ephron reviewed crime fiction for the Boston Globe for years and writes it herself. Clues, red herrings, the detective's private life, and a practical section on selling the book. Get the revised edition.",
        q: 'Writing and Selling Your Mystery Novel Hallie Ephron',
      },
      {
        title: 'Writing and Selling Thriller Screenplays and Writing and Selling Drama Screenplays',
        author: 'Lucy V. Hay',
        note: "Hay is a script editor and head reader for the London Screenwriters' Festival. Two short books in Kamera's Writing and Selling series, each covering what readers in that genre expect and how the market treats it.",
        q: 'Lucy V. Hay Writing and Selling Screenplays',
      },
      {
        title: 'An Introduction to Film Genres',
        author: 'Lester Friedman, David Desser, Sarah Kozloff, Martha Nochimson and Stephen Prince',
        note: "A college textbook, and a readable one. Each chapter takes a genre (western, horror, musical, crime and so on) through its history and its standard moves, with close looks at key films.",
        q: 'An Introduction to Film Genres Friedman',
      },
    ],
  },
  {
    id: 'watching',
    label: 'Watching films closely',
    deck: 'Writers who can read a film write better ones.',
    books: [
      {
        title: 'Reading the Silver Screen and How to Read Literature Like a Professor',
        author: 'Thomas C. Foster',
        note: "Foster is a literature professor who writes like he's talking to you over coffee. The film book covers how a shot, a cut or a piece of music means something; the literature one, which came first, does the same for symbols, weather and meals.",
        q: 'Thomas C. Foster Reading the Silver Screen',
      },
      {
        title: 'The Art of Watching Films',
        author: 'Joseph M. Boggs and Dennis W. Petrie',
        note: "A standard intro-to-film textbook, now in many editions. Chapters on theme, plot, character, cinematography, editing and sound, with questions at the end of each that work well as a viewing checklist. Older editions are cheap and nearly as good.",
        q: 'The Art of Watching Films Boggs Petrie',
      },
      {
        title: 'Film Studies: An Introduction',
        author: 'Ed Sikov',
        note: "Short and clear, built around the vocabulary of film form: mise-en-scène, framing, editing, sound. If the film lessons in Eve made you want more, this is the next step.",
        q: 'Film Studies An Introduction Ed Sikov',
      },
      {
        title: 'A Short History of Film',
        author: 'Wheeler Winston Dixon and Gwendolyn Audrey Foster',
        note: "From the earliest projected films to the streaming era, country by country. Good for finding the older movies your favorite directors were copying.",
        q: 'A Short History of Film Dixon Foster',
      },
      {
        title: 'The Aesthetics and Psychology of the Cinema',
        author: 'Jean Mitry',
        note: "The hard one on the list. Mitry was a French theorist and a founder of the Cinémathèque française, and this is a big, demanding book about how film produces meaning in the viewer's head. Dip in; don't feel bad about not finishing it.",
        q: 'Aesthetics and Psychology of the Cinema Mitry',
      },
      {
        title: 'Very Short Introductions (film titles)',
        author: 'Oxford University Press',
        note: "Pocket-size books by specialists, around a hundred and fifty pages each. Film, Documentary Film and Film Music are all in the series. Cheap, quick and reliable.",
        q: 'Very Short Introduction film Oxford',
      },
    ],
  },
  {
    id: 'making',
    label: 'Directing and editing',
    deck: 'What happens to the script after you hand it over.',
    books: [
      {
        title: 'On Directing Film',
        author: 'David Mamet',
        year: 1991,
        note: "Taken from Mamet's lectures at Columbia. His argument is that a film should be told through a series of uninflected shots cut together, the way Eisenstein described it, and that most scenes are overwritten. Short, cranky and full of good arguments.",
        q: 'On Directing Film David Mamet',
      },
      {
        title: 'In the Blink of an Eye',
        author: 'Walter Murch',
        note: "Murch edited The Conversation, Apocalypse Now and The English Patient. This little book explains why a cut works, including his rule of six, which ranks emotion above story, rhythm and everything else. Writers come away knowing what to leave out of a scene.",
        q: 'In the Blink of an Eye Walter Murch',
      },
      {
        title: "The Filmmaker's Handbook",
        author: 'Steven Ascher and Edward Pincus',
        note: "The thick technical reference: cameras, lenses, lighting, sound, editing, budgets. You won't read it cover to cover, but it answers the question \"how would they actually shoot this?\"",
        q: "The Filmmaker's Handbook Ascher Pincus",
      },
      {
        title: 'The Hollywood Standard',
        author: 'Christopher Riley',
        note: "A formatting guide that came out of studio script departments. Every element of a screenplay page, what it's for, and how it should look. When two formatting sources disagree, this is a good tiebreaker.",
        q: 'The Hollywood Standard Christopher Riley',
      },
    ],
  },
  {
    id: 'business',
    label: 'The business',
    deck: 'How scripts actually get bought, made, or ignored.',
    books: [
      {
        title: 'Adventures in the Screen Trade',
        author: 'William Goldman',
        year: 1983,
        note: "Goldman wrote Butch Cassidy and the Sundance Kid and All the President's Men, and this is where \"Nobody knows anything\" comes from. Funny, gossipy and still the most honest account of how studios decide.",
        q: 'Adventures in the Screen Trade William Goldman',
      },
      {
        title: 'Kill the Dog: The First Book on Screenwriting to Tell You the Truth',
        author: 'Paul Guyot',
        year: 2023,
        note: "Guyot has written and produced a lot of television, including The Librarians and NCIS: New Orleans, and co-wrote Geostorm. The title is a jab at Save the Cat, and much of the book argues against formula guides. Worth reading next to the books it argues with.",
        q: 'Kill the Dog Paul Guyot',
      },
      {
        title: 'The Business of Film: A Practical Introduction',
        author: 'Paula Landry and Stephen R. Greenwald',
        note: "Financing, distribution, deal structures and where the money goes. Dry in places, but it explains why some scripts are easy to say yes to and others aren't.",
        q: 'The Business of Film Landry Greenwald',
      },
      {
        title: 'Screenwriting books by William C. Martell',
        author: 'William C. Martell',
        note: "Martell has written a long run of cable and HBO thrillers and the Script Secrets column. His best known book is The Secrets of Action Screenwriting; his shorter Blue Books answer one practical question each.",
        q: 'William C. Martell screenwriting',
      },
    ],
  },
  {
    id: 'writing-life',
    label: 'On writing in general',
    deck: 'Not about scripts at all, and still useful.',
    books: [
      {
        title: 'On Writing (and Writers): A Miscellany of Advice and Opinions',
        author: 'C. S. Lewis',
        year: 2022,
        note: "More than a hundred excerpts from Lewis's letters, essays and books, collected by David C. Downing. Lewis on adjectives, on writing for children, on why a story needs more than a string of events. His essay collection On Stories is the natural next read.",
        q: 'C.S. Lewis On Writing and Writers',
      },
    ],
  },
]
