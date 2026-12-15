// All text below is reproduced from KLS STEAM, Issue 1 (Winter 2026).
// Rights belong to the individual student authors and artists.

export type PieceKind = "poem" | "prose" | "letter";

export interface Piece {
  slug: string;
  title: string;
  author: string;
  authorSlug?: string;
  kind: PieceKind;
  epigraph?: string;
  /** Poems: lines separated by \n, stanzas by a blank line. Leading spaces mean an indented line.
   *  Prose: paragraphs separated by a blank line. */
  body: string;
  /** A short line used on cards. */
  teaser: string;
  /** Numbered sections (used by "13 Ways of Looking at Dust"). */
  sections?: { label: string; body: string }[];
  signoff?: string[];
}

export const issue = {
  journal: "KLS STEAM",
  subtitle: "A Literary Journal",
  number: 1,
  season: "Winter 2026",
  theme: "Universes at Night",
  school: "Khan Lab School",
  place: "Mountain View, California",
  prompt:
    "What is a dream you will never forget and/or wish you could change the ending to?",
  masthead: [
    { role: "Co-Editors-in-Chief", names: ["Aria Patel", "Shreeya Kurapati"] },
    { role: "Design & Layout", names: ["Aria Patel", "Isha Ghosh"] },
    { role: "Faculty Advisor", names: ["Addie Mahmassani"] },
  ],
  copyright: [
    "Copyright © 2026 by KLS STEAM and Khan Lab School.",
    "All rights revert to the individual student authors and artists upon publication. No part of this publication may be reproduced without permission from the individual creators or KLS STEAM.",
    "The works in this journal are creations of student imagination and expression. The views expressed by contributors do not necessarily reflect those of the editors, faculty advisor, or Khan Lab School.",
  ],
  cover: {
    title: "Dreamscapes",
    artist: "Isha Ghosh",
    credit: "Dreamscapes by Isha Ghosh, Class of 2027. Acrylic, 2024.",
    alt: "Acrylic painting on a starry night sky full of clouds and moons in many phases. On the left, a figure lies curled with a colorful kaleidoscope pattern of eyes over her face. In the center, a girl arches backward as if underwater, bubbles rising from her lips, a dark forest of bare trees inside her silhouette. On the right, a girl's face is seen through a large dreamcatcher with beads and red and green feathers.",
    artistBio:
      "Isha Ghosh is a high school senior whose art often explores the ideologies of identity, memory, and the hidden weight of psychological distress. She has worked in a variety of mediums such as charcoal, graphite, watercolor, oil, and mixed media. Her process involves turning personal experience into symbolic and sometimes abstract imagery.",
    statement:
      "This acrylic painting delves into my interpretation of the inner psyche, where dreams and reality converge. The submerged, arched figure is meant to capture the multidimensional nature of dreams, evoking both a sense of security and vulnerability. On the left, the kaleidoscopic composition mirrors the volatile nature of our emotions, reminding us that dreams are not always comforting but can often be complex and unsettling. The phases of the moon symbolize the repetitive, everlasting nature of dreams. Finally, on the right, the face being drawn toward the dreamcatcher reflects our deep desire for balance and safety in an often chaotic world.",
    // Hotspots on the painting, positioned in percent of the image box.
    hotspots: [
      {
        id: "kaleidoscope",
        label: "The kaleidoscope",
        x: 11,
        y: 56,
        text: "On the left, the kaleidoscopic composition mirrors the volatile nature of our emotions, reminding us that dreams are not always comforting but can often be complex and unsettling.",
      },
      {
        id: "moons",
        label: "The phases of the moon",
        x: 22,
        y: 14,
        text: "The phases of the moon symbolize the repetitive, everlasting nature of dreams.",
      },
      {
        id: "figure",
        label: "The submerged, arched figure",
        x: 45,
        y: 52,
        text: "The submerged, arched figure is meant to capture the multidimensional nature of dreams, evoking both a sense of security and vulnerability.",
      },
      {
        id: "dreamcatcher",
        label: "The dreamcatcher",
        x: 81,
        y: 38,
        text: "On the right, the face being drawn toward the dreamcatcher reflects our deep desire for balance and safety in an often chaotic world.",
      },
    ],
  },
};

export const editorsNote: Piece = {
  slug: "editors-note",
  title: "Editors’ Note",
  author: "Aria Patel and Shreeya Kurapati",
  kind: "letter",
  teaser: "If you have somehow stumbled across this literary journal, you may want to check your sanity.",
  body: `Dear reader,

If you have somehow stumbled across this literary journal, you may want to check your sanity. Nevertheless, we are so grateful to have you here, reading our first-ever literary journal. Let’s talk about dreams for a moment (before you immerse yourself in them). Dreams are emotions, thoughts, sensations, and images pieced together to create a mental mosaic. Some dreams are so clear that you could’ve sworn they happened in real life, while others flee away as you are welcomed—well, forced—back into the physical world. And maybe you’ve slapped yourself on the face to escape a lucid dream you itched to get out of . . . or perhaps only Aria has done that before.

We tasked our contributors with this question: *What is a dream you will never forget and/or wish you could change the ending to?* This issue’s literary works blend the real world with ones only reachable at night.

We are so appreciative of all of the students who took time to craft a piece for our journal and can’t wait for you, reader, to delve into them. As you read, we urge you to think about the intersection of reality and dreams. Ask yourself: what might your dreams be telling you? (We hope you believe that is possible.) And consider this possibly even more pressing question: *what marks the boundary between dreams and delusion?*`,
  signoff: ["Dream on,", "Aria Patel and Shreeya Kurapati"],
};

export const pieces: Piece[] = [
  {
    slug: "hamartia",
    title: "Hamartia",
    author: "Amelia Pai",
    authorSlug: "amelia-pai",
    kind: "poem",
    teaser: "There I hunger for love, a ghosting of the bones",
    body: `There I hunger for love, a ghosting of the bones
wretched and unseemly, a lingering of the spine
heavy and grotesque, wild and full-chested, a chime
spelling fatality and besmirched with paranoia,
yearning to live and be alive, the low simmer
of festival lights the stage to our coalescence,
the muted whiplash of cheap rock our dynasty,
the babyish pastel-pink of the carousel our
romance, and perhaps I am still a baby,

bashfully entwining my sun-speckled legs
at the amusement flitting across your face,
soft in its teasing and scrunched with humor,
as I beg to ride the Ferris wheel once again,
just close enough to pierce the stars, the hands
of the clock frozen at eleven, the breeze a flutter at
my lips, a voice to my desires, perilous in nature and
ripe with hesitance, the forbidden fruit plucked
and oozing with wanton sacrifice, a bending of
the will and an unfurling of the mind, absurd in
every aspect but tasting of lush desserts,

the chocolate smeared at the cusp of your jaw, the
gleam of alabaster teeth as I reach out to smudge
it away, my heart set afire and my face blushed anew,
the sight of you perched ultraviolet on the veranda,
beguiling and blissfully immoral, carved in quintessence
and bathed in porcelain, your hair a dark curtain to
your face, draped in glamour, your mouth an ode
to your verity, keen with wit, your body a vessel to
excellence, never faltering, never afraid,

and I almost lose it, the urge to fling myself into the depths
and drown in the hysteria of attachment, the frenzied fever
of adoration, the rose-white of girlhood a distant utopia,
innocence metamorphosing into rot, lost and tremulous
as I succumb to the disease that is love.`,
  },
  {
    slug: "underbrush",
    title: "Underbrush",
    author: "Sitara Gopal",
    authorSlug: "sitara-gopal",
    kind: "poem",
    teaser: "I buried a sparrow in a moonless field.",
    body: `I buried a sparrow in a moonless field.
Once so alive, throbbing with fervor,
giddy with some unknowable faith.
Now, petrified and frigid, bones thin.
Silky, stiff wings that had once fluttered
like a heart sent reeling,
furiously pumping streams of burning blood.
Pulse proof enough of a final promise.

Barely much bigger, my fingers had reached
to the desperate thing caught in a bramble.
The thorns tore at my skin and I pulled back nothing
but bright bruised berries and wet mud.

In midnight’s gloom, the plum grass blushed blue,
thick roots knotted the ground,
but I only needed a pocket of soil.

I live on, my heels and hands dripping red,
head thrumming like wings in motion,
stuttered yet undeniably alive.`,
  },
  {
    slug: "the-approach",
    title: "The Approach",
    author: "Anonymous",
    authorSlug: "anonymous",
    kind: "poem",
    teaser: "When, at last, we / And I as well are nearing midnight",
    body: `When, at last, we
And I as well are nearing midnight, the countdown speeds up
Faster like how seasons pass in a day to someone who lives
Indoors all their life, when we approach that day
The blank hour will approach us, too, from the other side,
And clouds begin to swoop across the sky, rushing down onto us
To cushion us from the inevitability of tomorrow,
    that cyclone with a million eyes.

When, at first, I
And we all begin to awaken to a gray morning
The street bright, the sky dark
And we are walking in the middle of the street, while behind us
All the streetlights blink out one by one
A swarm of leaves blows across the street
The sun darts above the clouds,
    and we are swept out up onwards through the sky.`,
  },
  {
    slug: "13-ways-of-looking-at-dust",
    title: "13 Ways of Looking at Dust",
    author: "Tima Steuck",
    authorSlug: "tima-steuck",
    kind: "poem",
    epigraph: "after Wallace Stevens",
    teaser: "Among the sunlit room, / The only moving thing / Was the dust.",
    body: "",
    sections: [
      { label: "1", body: `Among the sunlit room,
The only moving thing
Was the dust.` },
      { label: "2", body: `I was of three minds,
Like a shelf
On which there are three kinds of dust:
Skin, star, and the small wreck of paper.` },
      { label: "3", body: `The dust drifted in the afternoon light.
It was a small part of the pantomime.` },
      { label: "4", body: `A woman and a windowsill
Are one.
A woman and a windowsill and dust
Are one.` },
      { label: "5", body: `I do not know which to prefer,
The beauty of settling
Or the beauty of the instant just after
The door is closed,
The dust rising
Or the dust remembering the floor.` },
      { label: "6", body: `Footprints filled the long hallway
With the soft grammar of leaving.
The shadow of the dust
Crossed them,
To and fro.
The mood
Traced in the shadow
An indecipherable cause.` },
      { label: "7", body: `O thin ones of the attic,
Why do you imagine golden cities?
Do you not see how the dust
Walks around the feet
Of the women about you?` },
      { label: "8", body: `I know noble accents
And lucid, inescapable rhythms;
But I know, too,
That the dust is involved
In what I know.` },
      { label: "9", body: `When the dust lay out of sight,
It marked the edge
Of one of many circles.` },
      { label: "10", body: `At the sight of dust
Rising green in a barn’s slant light,
Even the bawds of cleanliness
Would cry out sharply.` },
      { label: "11", body: `He rode over Nevada
In a glass coach.
Once, a fear pierced him,
In that he mistook
The dust of his own wheels
For the dust of his own bones.` },
      { label: "12", body: `The vacuum is humming.
The dust must be near its end.` },
      { label: "13", body: `It was evening all afternoon.
It was snowing
And it was going to snow.
The dust sat
In the cedar-limbs of the lamp.` },
    ],
  },
  {
    slug: "a-chaotic-friday",
    title: "A Chaotic Friday",
    author: "Khushi Thakkar",
    authorSlug: "khushi-thakkar",
    kind: "prose",
    teaser: "A dream is almost a hypnotic state. And so we are always dreaming.",
    body: `A dream is almost a hypnotic state. And so we are always dreaming.

On Fridays we enter a hypnotic state in which chaos permeates all actions. With the possibility of free time, our minds wander, subconsciously listening to extraterrestrial entities’ meaningful and entertaining screams. They impose visions upon us with dollops of dopamine, inducing what we call *inspiration*. Only on a Friday did we drop a pie platter onto our director’s head, imagining the descent of the pie-shaped hat as a mildly quirky crowning of a director. The entities gently bounce away fears of repercussions and worries of the villainous time constraints, directing our attention toward the meaning of life: *chaos*. Only on a Friday did we declare kinship with a caricatured balloon, denominating it Len, and giving it the opportunity to rise in balloon society. Len no longer lost the never-ending battle against gravity as all air-filled balloons do, but instead used our technological devices to hover at head height. Rest in peace, Len.

*A MOMENT OF SILENCE FOR LEN.*

Only on a Friday did we sign a petition for a homecoming piano waltz—much to the piano player’s dismay—accompanied by Irish dancing. The extraterrestrial entities blew apart societal fears, encouraging rapid explanations (‘please, please, please sign the petition. For chaos!’) to partial strangers. In this hypnotic state the monotonous atmosphere crumbled, dispersing an ingrained universal view in favor of a humorous parody. We, in these minor moments of happiness, hear the society of extraterrestrial entities synergize upon one decision, and live in chaotic peace.

But alas, we are losing free time, and the entities’ desperate screams and screeches and tired whispers drown in white noise. We ignore their numerous deaths under the pretense of attaining ‘success,’ a metric defined by money and academic achievements. But an academic weapon can’t win a war if the soldier wielding it is dead. For we are extraterrestrial entities, and we are facing extinction.`,
  },
];

export const readingOrder: Piece[] = [editorsNote, ...pieces];

export function getPiece(slug: string): Piece | undefined {
  return readingOrder.find((p) => p.slug === slug);
}

export interface Person {
  slug: string;
  name: string;
  role?: string;
  /** Paragraphs. Inline *text* renders in italics. Empty when no bio was provided. */
  bio: string[];
  works: string[];
}

export const editors: Person[] = [
  {
    slug: "shreeya-kurapati",
    name: "Shreeya Kurapati",
    role: "Co-Editor-in-Chief",
    bio: [
      "Shreeya Kurapati (Co-Editor-in-Chief) is a student at Khan Lab School who loves finding connections between seemingly different fields. She is especially drawn to the intersection of STEM and the humanities, exploring how an individual’s work reflects their personality and surroundings. Outside of academics, she enjoys poetry, building websites, and diving into research on topics that spark her curiosity.",
    ],
    works: ["editors-note"],
  },
  {
    slug: "aria-patel",
    name: "Aria Patel",
    role: "Co-Editor-in-Chief",
    bio: [
      "Aria Patel (Co-Editor-in-Chief) is a student at Khan Lab School in Mountain View. She is an intern at *En•Trance Journal*, a Managing Editor of *Khranicle*, and co-founder of the *KLS STEAM Literary Journal*. Her NYT Tiny Memoir Contest piece was in the top 20% of submissions in the 2025 cycle. In the summer of 2026, she participated in the Iowa Young Writers’ Studio Online creative writing program. In her free time, she enjoys reading, baking, hiking, hanging out with friends, and watching *King of the Hill*.",
    ],
    works: ["editors-note"],
  },
];

export const contributors: Person[] = [
  {
    slug: "amelia-pai",
    name: "Amelia Pai",
    bio: [
      "Amelia Pai is fifteen years old and an aspiring poet who strives to make people laugh, cry, and lament with her words alone. She has a passion for writing and seeks to cultivate self-expression and emotion in the world when it needs it the most. Her work delves into themes of humanity, sin, and heavenly beauty. Along with creating poems, she enjoys writing stories about her favorite media, whether short or long, developing characters, and reading. When she’s not writing (which is rarely), she likes talking to her friends and sleeping.",
    ],
    works: ["hamartia"],
  },
  {
    slug: "sitara-gopal",
    name: "Sitara Gopal",
    bio: [
      "Sitara Gopal is a junior at Khan Lab School and a member of the Poetry Club. She is passionate about poetry and creative writing, and ready to learn more!!",
    ],
    works: ["underbrush"],
  },
  {
    slug: "anonymous",
    name: "Anonymous",
    bio: [
      "Anonymous is a concept. It has no concrete image or form. It is a universal mask that we wear whenever we are too shy to own up to our actions and works. I am anonymous right now; perhaps you will be too when I get done with this whole business. Nevertheless, I hope you like my poem. I write for you and only you, dear Reader. Toodle-oo.",
    ],
    works: ["the-approach"],
  },
  {
    slug: "tima-steuck",
    name: "Tima Steuck",
    bio: [],
    works: ["13-ways-of-looking-at-dust"],
  },
  {
    slug: "khushi-thakkar",
    name: "Khushi Thakkar",
    bio: [
      "Khushi Thakkar is a junior who enjoys writing, reading, and creating conspiracy theories. She is in the process of rewriting a novel (which will eventually be completed . . . hopefully) and has written numerous articles for *Khranicle* (mostly satire). Since Khushi was told that anything can be put in a bio, she’d like to say that badgers rule, but cats will soon take over the world.",
    ],
    works: ["a-chaotic-friday"],
  },
  {
    slug: "isha-ghosh",
    name: "Isha Ghosh",
    role: "Cover artist",
    bio: [issue.cover.artistBio],
    works: [],
  },
];
