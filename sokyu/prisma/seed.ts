import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌸 Seeding database...')

  // Clear existing data
  await prisma.chapter.deleteMany()
  await prisma.character.deleteMany()
  await prisma.note.deleteMany()

  // Create sample chapters
  const chapters = await Promise.all([
    prisma.chapter.create({
      data: {
        title: 'Beneath the Cherry Blossoms',
        slug: 'beneath-the-cherry-blossoms',
        series: 'Sakura Chronicles',
        chapterNumber: 1,
        summary: 'Under the endless pink petals, Yuki discovers a letter that will change everything. The spring wind carries secrets older than the ancient trees themselves.',
        contentMdx: `# Beneath the Cherry Blossoms

The petals fell like pink snow, coating the ground in a soft blanket of spring. Yuki walked slowly down the path, her hand trailing along the ancient stone wall that bordered the temple grounds.

> "Some things," her grandmother used to say, "are best discovered when the sakura blooms."

She hadn't understood then. But standing here now, with the letter clutched in her trembling hands, she finally did.

## The Discovery

The envelope was yellowed with age, its edges worn soft like old silk. The handwriting on the front was familiar—achingly so—though she had never seen it before.

*To my granddaughter, when the time comes.*

How had it ended up here, tucked between the roots of the oldest cherry tree in the garden? And how had she known to look?

---

The contents would change everything she thought she knew about her family. About herself.

But first, she had to find the courage to read it.

:::callout
This is the beginning of a journey that spans three generations and two worlds separated by more than just time.
:::

The wind picked up, scattering petals across her vision. Somewhere in the distance, a bell chimed—once, twice, three times.

It was time.`,
        tags: JSON.stringify(['sakura', 'mystery', 'family']),
        coverImage: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=800',
        status: 'published',
        readingTime: 3,
        date: new Date('2024-03-01'),
      },
    }),
    prisma.chapter.create({
      data: {
        title: 'Letters from the Past',
        slug: 'letters-from-the-past',
        series: 'Sakura Chronicles',
        chapterNumber: 2,
        summary: 'The letter reveals a hidden history, and Yuki must decide whether to follow the path laid out by her grandmother decades ago.',
        contentMdx: `# Letters from the Past

Yuki's hands trembled as she unfolded the delicate paper. The ink had faded to a soft brown, but the words remained clear—a testament to the quality of the brush that had written them.

## The Message

*My dearest Yuki,*

*If you are reading this, then the cherry tree has deemed you ready. I know you must have many questions. I wish I could answer them all in person, but time, as always, has other plans.*

*There is a place where the boundary between our world and another grows thin. I found it when I was your age, during the spring of my seventeenth year. The sakura there blooms eternal, and the people who dwell beneath its branches have waited generations for someone to return.*

*The key is enclosed. Use it when the moon is full and the petals fall upward.*

*With all my love,*
*Grandmother Hana*

---

Yuki looked up from the letter. Petals fall *upward*? That was impossible.

And yet, as she watched, a single pink petal rose from the ground, drifting slowly toward the sky like a reverse snowflake.

Her heart stopped.

The key in the envelope was warm against her palm—warmer than it should be. It seemed to pulse with its own heartbeat.

## The Decision

She could put it back. Bury the letter where she found it and pretend none of this had happened. Go back to her normal life, her normal problems.

But Grandmother Hana had chosen her for a reason.

And somewhere, in a world where cherry blossoms never fell, someone was waiting.`,
        tags: JSON.stringify(['sakura', 'mystery', 'magic', 'grandmother']),
        coverImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800',
        status: 'published',
        readingTime: 4,
        prevSlug: 'beneath-the-cherry-blossoms',
        date: new Date('2024-03-15'),
      },
    }),
    prisma.chapter.create({
      data: {
        title: 'The Eternal Garden',
        slug: 'the-eternal-garden',
        series: 'Sakura Chronicles',
        chapterNumber: 3,
        summary: 'Yuki steps through the threshold and finds herself in a world of eternal spring, but not everything is as peaceful as it seems.',
        contentMdx: `# The Eternal Garden

The transition felt like stepping through water—cold, then warm, then something beyond temperature entirely. When Yuki opened her eyes, she found herself in a garden that defied description.

## A World of Eternal Spring

Cherry trees stretched as far as the eye could see, their branches heavy with blossoms that glowed softly in the perpetual twilight. The sky above was painted in shades of pink and gold, with no sun or moon visible—just an endless, gentle luminescence.

The air smelled of flowers and rain and something else—something ancient and alive.

"You came."

Yuki spun around. A figure stood beneath the nearest tree, dressed in robes that shifted color with every movement. Their face was ageless—young and old at once—and their eyes held the depth of centuries.

"I am Kaede," they said, bowing slightly. "Guardian of the Threshold. Your grandmother and I were... friends."

---

> "Every world needs a bridge," Kaede explained as they walked. "A connection to remind it that it is not alone. Your family has served as that bridge for generations."

"But why?" Yuki asked. "Why my family?"

Kaede smiled, but there was sadness in it.

"Because your ancestor made a promise, long ago. And promises, once made in this place, cannot be broken."

## The Warning

They stopped at a clearing where the petals gathered in swirling patterns, forming shapes that almost looked like writing.

"This world is dying, Yuki. The bridge has been neglected too long. Without it, both our worlds will fade."

Yuki felt the weight of the key in her pocket. Heavy now. Demanding.

"What do I need to do?"

Kaede turned to face her fully, their expression grave.

"You must find the Four Pillars and restore them. But be warned—there are those here who do not wish the bridge to be rebuilt. They believe isolation is safety."

"And if I refuse?"

"Then the cherry blossoms will fall for the final time, and neither world will remember the other ever existed."`,
        tags: JSON.stringify(['sakura', 'fantasy', 'magic', 'new world']),
        coverImage: 'https://images.unsplash.com/photo-1478486982180-2de2fafa19f9?w=800',
        status: 'draft',
        readingTime: 5,
        prevSlug: 'letters-from-the-past',
        date: new Date('2024-04-01'),
      },
    }),
  ])

  // Update prev/next links
  await prisma.chapter.update({
    where: { slug: 'beneath-the-cherry-blossoms' },
    data: { nextSlug: 'letters-from-the-past' },
  })
  await prisma.chapter.update({
    where: { slug: 'letters-from-the-past' },
    data: { nextSlug: 'the-eternal-garden' },
  })

  // Create sample characters
  const characters = await Promise.all([
    prisma.character.create({
      data: {
        name: 'Yuki Hanamoto',
        slug: 'yuki-hanamoto',
        role: 'protagonist',
        faction: 'Human World',
        summary: 'A seventeen-year-old girl who discovers her family\'s connection to a world of eternal spring. Curious, brave, and carrying the weight of generations.',
        contentMdx: `## Profile

**Full Name:** Yuki Hanamoto (花本 雪)  
**Age:** 17  
**Birthday:** March 21 (Spring Equinox)  
**Blood Type:** AB  
**Height:** 162 cm  
**Role:** Protagonist, Bridge Walker

Yuki grew up hearing her grandmother's stories about magical worlds and eternal cherry blossoms. She always thought they were just fairy tales—until she found the letter.

Raised by her single mother after her father disappeared when she was young, Yuki learned early to be self-reliant.

## Appearance

Yuki has long black hair that she usually wears in a simple ponytail. Her eyes are an unusual shade of grey that sometimes seems to reflect pink in certain light—a trait shared by all Bridge Walkers.

She prefers practical clothing: comfortable jeans, sneakers, and her grandmother's old cardigan that she wears everywhere. The cardigan, though worn and faded, holds sentimental value as it was a gift from her grandmother.

When in the Eternal Garden, her appearance subtly changes—her hair seems to float slightly, and cherry blossom petals occasionally materialize around her.

## Personality

- **Curious** — Always asking questions, always seeking answers
- **Determined** — Once she sets her mind to something, nothing can stop her
- **Compassionate** — Feels deeply for others, sometimes to her own detriment
- **Doubtful** — Struggles with self-confidence, especially regarding her worthiness
- **Observant** — Notices details that others miss

Despite her doubts, Yuki possesses an inner strength that emerges when others need her. She tends to put others' needs before her own, sometimes to a fault.

## Plot

Yuki's journey begins when she discovers a mysterious letter from her grandmother hidden beneath an ancient cherry tree. This letter reveals her family's role as Bridge Walkers—guardians of the connection between the human world and the Eternal Garden.

**Key Events:**
1. Discovery of the letter and the key
2. First crossing into the Eternal Garden
3. Meeting Kaede, the Guardian of the Threshold
4. Learning about the Four Pillars

As a Bridge Walker, Yuki possesses latent abilities that are slowly awakening:
- **Threshold Sight** — Can see the thin places between worlds
- **Petal Speaking** — Can communicate through cherry blossom petals
- **Memory Walking** — Can experience memories stored in objects (developing)

## Relationships

Additional relationship details and dynamics with other characters.

## Gallery

*Images coming soon*

## Trivia

- Her name "Yuki" (雪) means "snow," contrasting with the spring/cherry blossom theme
- She is afraid of heights but doesn't let it stop her
- Her favorite food is her grandmother's mochi
- She keeps a journal where she writes down her grandmother's stories
- The grey of her eyes is called "sakura grey" by her mother

> "I don't know if I'm brave. I just know I can't walk away."

> "The stories were real. All of them. And now I have to decide if I want to be part of one."`,
        tags: JSON.stringify(['protagonist', 'bridge-walker', 'human']),
        coverImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800',
        firstAppearance: 'beneath-the-cherry-blossoms',
        relationships: JSON.stringify([
          { name: 'Grandmother Hana', type: 'family', slug: 'grandmother-hana' },
          { name: 'Kaede', type: 'mentor', slug: 'kaede' },
        ]),
        profileData: JSON.stringify({
          nameJP: '白雪雪',
          nameEN: 'Yuki Shirayuki',
          nameVIE: 'Shirayuki Yuki',
          gender: 'Female',
          age: '17',
          birthday: '21/03',
          height: '162cm',
          weight: '48kg',
          bloodType: 'O',
          occupation: 'High School Student',
          affiliation: 'Bridge Walkers',
          debutNovel: 'Eternal Garden: Beneath the Cherry Blossoms',
        }),
        status: 'published',
      },
    }),
    prisma.character.create({
      data: {
        name: 'Kaede',
        slug: 'kaede',
        role: 'supporting',
        faction: 'Eternal Garden',
        summary: 'The ageless Guardian of the Threshold, Kaede has watched over the boundary between worlds for centuries. Their friendship with Grandmother Hana shaped the fate of both realms.',
        contentMdx: `# Kaede

**True Name:** Unknown (Kaede is a chosen name meaning "maple leaf")  
**Age:** Centuries old  
**Role:** Guardian of the Threshold

## Background

Kaede's origins are shrouded in mystery. They claim to have been "born from the first petal that ever fell," though whether this is literal or metaphorical remains unclear.

As Guardian of the Threshold, Kaede's duty is to maintain the boundary between the human world and the Eternal Garden, and to guide the Bridge Walkers who serve as the connection between them.

## Personality

- **Wise** — Speaks with the weight of centuries
- **Patient** — Has learned that time moves differently for mortals
- **Melancholic** — Carries the sadness of watching generations pass
- **Hopeful** — Despite everything, believes in the possibility of renewal

## Abilities

- **Agelessness** — Does not age as mortals do
- **Petal Manipulation** — Can control cherry blossom petals
- **Memory Reading** — Can see the memories of those they touch
- **Threshold Walking** — Can move between worlds freely

## Appearance

Kaede's appearance shifts subtly depending on who is looking at them. To most, they appear as a person in their early twenties with long silver hair and eyes that change color like sunset clouds.

They wear flowing robes that seem to be made of woven petals, constantly shifting in color and pattern.

## Quotes

> "Time is a river, young one. You cannot fight its current, but you can choose where to swim."

> "Your grandmother asked me the same question once. She didn't like my answer either."`,
        tags: JSON.stringify(['guardian', 'ageless', 'mentor', 'mysterious']),
        coverImage: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800',
        firstAppearance: 'the-eternal-garden',
        relationships: JSON.stringify([
          { name: 'Yuki Hanamoto', type: 'student', slug: 'yuki-hanamoto' },
          { name: 'Grandmother Hana', type: 'old friend', slug: 'grandmother-hana' },
        ]),
        profileData: JSON.stringify({
          nameJP: '楓',
          nameEN: 'Kaede',
          nameVIE: 'Kaede',
          gender: 'Unknown',
          age: 'Centuries old',
          birthday: 'First Spring',
          position: 'Guardian',
          affiliation: 'Eternal Garden',
          occupation: 'Guardian of the Threshold',
        }),
        status: 'published',
      },
    }),
    prisma.character.create({
      data: {
        name: 'Grandmother Hana',
        slug: 'grandmother-hana',
        role: 'supporting',
        faction: 'Human World',
        summary: 'Yuki\'s grandmother, a previous Bridge Walker who left behind mysteries and a legacy that would shape her granddaughter\'s destiny.',
        contentMdx: `# Grandmother Hana

**Full Name:** Hana Hanamoto (花本 花)  
**Age:** Deceased (passed at 78)  
**Role:** Previous Bridge Walker, Yuki's predecessor

## Background

Hana discovered the Eternal Garden at seventeen, just like her granddaughter would decades later. She served as Bridge Walker for over fifty years, maintaining the connection between worlds.

Her decision to step away from her duties—and the consequences that followed—set in motion the events that Yuki must now navigate.

## Legacy

Though she appears only in letters and memories, Hana's influence permeates the story. Her choices shaped the current state of both worlds, and her wisdom guides Yuki even from beyond.

## Known Facts

- First discovered the garden during the spring of her seventeenth year
- Befriended Kaede and many others in the Eternal Garden
- Left detailed journals about her experiences (locations unknown)
- Hid the key in the cherry tree specifically for Yuki
- Reason for stepping away remains mysterious

## Quotes (from letters)

> "Some things are best discovered when the sakura blooms."

> "The key is not just a key, my dear. It is a promise, kept across generations."`,
        tags: JSON.stringify(['ancestor', 'bridge-walker', 'mysterious']),
        coverImage: 'https://images.unsplash.com/photo-1581579438747-104c53d7fbc4?w=800',
        firstAppearance: 'beneath-the-cherry-blossoms',
        relationships: JSON.stringify([
          { name: 'Yuki Hanamoto', type: 'granddaughter', slug: 'yuki-hanamoto' },
          { name: 'Kaede', type: 'old friend', slug: 'kaede' },
        ]),
        profileData: JSON.stringify({
          nameJP: '花本 花',
          nameEN: 'Hana Hanamoto',
          nameVIE: 'Hanamoto Hana',
          gender: 'Female',
          age: '78 (at death)',
          birthday: '05/04',
          occupation: 'Former Bridge Walker',
          affiliation: 'Human World / Bridge Walkers',
        }),
        status: 'published',
      },
    }),
  ])

  // Create sample notes
  const notes = await Promise.all([
    prisma.note.create({
      data: {
        title: 'The Four Pillars',
        slug: 'the-four-pillars',
        type: 'lore',
        summary: 'An exploration of the Four Pillars that maintain the boundary between worlds, their locations, and their significance.',
        contentMdx: `# The Four Pillars

The Four Pillars are ancient structures that maintain the boundary between the human world and the Eternal Garden. Each represents a fundamental aspect of existence.

## The Pillars

### 1. The Pillar of Memory
Located in the heart of the oldest cherry grove, this pillar preserves the shared memories of both worlds. When it weakens, people begin to forget the stories of their ancestors.

### 2. The Pillar of Growth
Found at the edge of the Eternal Garden where new blossoms first appear. It represents renewal and the cycle of life. Its weakening causes the cherry trees to stop blooming.

### 3. The Pillar of Connection
Situated at the main threshold between worlds. It embodies the bonds between people across different realms. As it fades, the threshold becomes harder to cross.

### 4. The Pillar of Promise
The most mysterious of the four, its location is known only to the Bridge Walkers. It represents the vows made between worlds and the commitment to maintain them.

## Current State

Three of the Four Pillars have weakened significantly since Grandmother Hana stopped her duties. Only the Pillar of Promise remains strong, sustained by the oath that cannot be broken.

## Restoration

Each Pillar requires a specific ritual to restore. Yuki must discover these rituals through her journey and decide if she is willing to pay the price each demands.`,
        tags: JSON.stringify(['worldbuilding', 'magic-system', 'pillars']),
        status: 'published',
        date: new Date('2024-03-10'),
      },
    }),
    prisma.note.create({
      data: {
        title: 'Author\'s Note: The Inspiration',
        slug: 'authors-note-inspiration',
        type: 'author-note',
        summary: 'Behind-the-scenes look at the inspiration for the Sakura Chronicles and its themes.',
        contentMdx: `# Author's Note: The Inspiration

Thank you for reading the Sakura Chronicles! I wanted to share a bit about where this story came from.

## The Beginning

This story started with a simple image: a girl standing under a cherry tree, watching petals fall upward instead of down. That image haunted me for months before I finally started writing.

## Themes

At its heart, this is a story about:

- **Legacy** — What do we inherit from those who came before us?
- **Choice** — How do our decisions shape not just our lives, but the lives of others?
- **Connection** — What does it mean to be a bridge between different worlds, different people?

## The Cherry Blossoms

In Japanese culture, cherry blossoms (sakura) represent the transient nature of life—beautiful but fleeting. I wanted to explore what it would mean for them to be eternal, and whether that would be a gift or a curse.

## Thank You

This story wouldn't exist without readers like you. Every comment, every bookmark, every moment you spend in this world means everything to me.

With gratitude,
*The Author*`,
        tags: JSON.stringify(['meta', 'inspiration', 'themes']),
        status: 'published',
        date: new Date('2024-03-05'),
      },
    }),
    prisma.note.create({
      data: {
        title: 'Language of Flowers',
        slug: 'language-of-flowers',
        type: 'trivia',
        summary: 'A guide to the symbolic meanings of flowers in the Sakura Chronicles universe.',
        contentMdx: `# The Language of Flowers

In the Eternal Garden, flowers carry meanings that transcend simple beauty. Understanding their language is essential for navigating this world.

## Common Flowers and Their Meanings

| Flower | Meaning |
|--------|---------|
| Cherry Blossom (Sakura) | Transience, new beginnings, hope |
| Wisteria | Long life, immortality, patience |
| Camellia | Love, admiration, perfection |
| Chrysanthemum | Truth, grief, loyalty |
| Plum Blossom | Perseverance, hope in adversity |

## Special Combinations

When flowers appear together, their meanings combine:

- **Sakura + Wisteria** = A wish for eternal new beginnings
- **Camellia + Chrysanthemum** = Love that survives even death
- **Plum + Sakura** = Hope that perseveres through change

## In the Story

Pay attention to which flowers appear in each scene—they often foreshadow what's to come or reveal hidden emotions of the characters.

The garden itself seems to respond to the emotional state of those within it, blooming different flowers depending on the circumstances.`,
        tags: JSON.stringify(['symbolism', 'flowers', 'guide']),
        status: 'published',
        date: new Date('2024-03-20'),
      },
    }),
  ])

  console.log('✨ Seeding complete!')
  console.log(`   - ${chapters.length} chapters`)
  console.log(`   - ${characters.length} characters`)
  console.log(`   - ${notes.length} notes`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

