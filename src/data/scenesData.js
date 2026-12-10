/**
 * ============================================================================
 * CUSTOM PHOTO SLOTS CONFIGURATION
 * ============================================================================
 * Attach your personal photos anytime without breaking layout or aspect ratios.
 * Every slot uses <CustomPhotoFrame /> with locked dimensions and `object-fit: cover`.
 *
 * Steps to attach a photo:
 * 1. Drop your image file (e.g., `.jpg`, `.png`, `.webp`) into:
 *      public/assets/custom-photos/
 * 2. Replace `src: ''` below with the path string, e.g.:
 *      src: '/assets/custom-photos/scene4-youthfest.jpg'
 * 3. Save the file — no CSS or layout adjustments needed!
 */
export const CUSTOM_PHOTO_SLOTS = {
  // SCENE 4 — Custom photo slot (e.g., Youth Fest Polaroid / Infosys Camp memory)
  scene4: {
    id: 'scene-4-custom-photo',
    src: '/assets/custom-photos/scene4.jpg', // <-- Attach Scene 4 photo here, e.g. '/assets/custom-photos/scene4.jpg'
    alt: 'Scene 4 treasured snapshot',
    caption: 'A moment worth keeping forever',
    slotLabel: 'Scene 4 Custom Photo Slot',
    slotHint: 'Set CUSTOM_PHOTO_SLOTS.scene4.src in src/data/scenesData.js',
    variant: 'polaroid',
  },

  // SCENE 10 — Custom photo slot (e.g., Onam unplanned matching shades memory)
  scene10: {
    id: 'scene-10-custom-photo',
    src: '/assets/custom-photos/scene10.jpg', // <-- Attach Scene 10 photo here, e.g. '/assets/custom-photos/scene10.jpg'
    alt: 'Scene 10 Onam memory snapshot',
    caption: 'Matching shades & grace',
    slotLabel: 'Scene 10 Custom Photo Slot',
    slotHint: 'Set CUSTOM_PHOTO_SLOTS.scene10.src in src/data/scenesData.js',
    variant: 'portrait',
  },

  // POST-CREDITS / ENDING LETTER — Dedicated photo slot beside the final letter
  ending: {
    id: 'ending-custom-photo',
    src: '/assets/custom-photos/scene10.jpg', // <-- Attach Final Letter photo here, e.g. '/assets/custom-photos/ending.jpg'
    alt: 'Best friends keepsake photograph',
    caption: 'Forever grateful for you',
    slotLabel: 'Ending Letter Photo Slot',
    slotHint: 'Set CUSTOM_PHOTO_SLOTS.ending.src in src/data/scenesData.js',
    variant: 'portrait',
  },
};

/**
 * ============================================================================
 * SCENES 1–10 DATA (Structured Linear Progression)
 * ============================================================================
 * - `fullImage` maps directly to `full image/{1..10}.png`
 * - `objectSheetImage` maps directly to `objects/{1..10}.png`
 * - Each object's `objectImage` is the crisp close-up extracted from `objects/{n}.png`
 * - Each `hitbox` uses percentages `{ left, top, width, height }` matching the 16:9 scene
 */
export const SCENES_DATA = [
  {
    id: 'scene-1',
    number: 1,
    title: 'The Classroom & Everyday Hustle',
    subtitle: 'Where tired mornings, forgotten chargers, and quiet grit began.',
    fullImage: '/full-image/1.png',
    objectSheetImage: '/objects/1.png',
    overviewMessage:
      'Between rushed autos, heavy laptops, and shared water bottles, these ordinary college days quietly built an extraordinary bond.',
    objects: [
      {
        id: 'handbag',
        label: 'Handbag',
        objectImage: '/assets/objects/scene-1/handbag.png',
        hitbox: { left: 5.5, top: 66.2, width: 4.0, height: 7.6 },
        wording:
          'Whenever I see a rose handbag, it reminds me of her. Even though the bag has no space for a laptop, she still brings her books, laptop, and tiffins together.',
      },
      {
        id: 'report',
        label: 'Report',
        objectImage: '/assets/objects/scene-1/report.png',
        hitbox: { left: 10.5, top: 63.5, width: 4.0, height: 7.8 },
        wording:
          'I remember a fun moment when she had a report submission and realized just 10 minutes before that she forgot it in her room. We both took an auto, got the report, and reached on time—there was a little bit of tension and high pressure, yet we managed.',
      },
      {
        id: 'laptop',
        label: 'Laptop',
        objectImage: '/assets/objects/scene-1/laptop.png',
        hitbox: { left: 37.8, top: 60.0, width: 4.4, height: 6.2 },
        wording:
          "Her heavy gaming TUF isn't even her favorite laptop because of its weight, yet she brings it to college, sits in the front bench, and studies harder to crack interviews and get a job so she can get relief from marriage pressure at home.",
      },
      {
        id: 'clock',
        label: 'Clock',
        objectImage: '/assets/objects/scene-1/clock.png',
        hitbox: { left: 41.2, top: 15.0, width: 8.0, height: 14.2 },
        wording:
          "In final year, she always says she doesn't like coming to college and waits eagerly for college to finish because she is tired of explaining herself and needs some peace from colleagues and academics.",
      },
      {
        id: 'charger',
        label: 'Charger',
        objectImage: '/assets/objects/scene-1/charger.png',
        hitbox: { left: 61.2, top: 78.0, width: 6.2, height: 10.2 },
        wording:
          "This is an interesting part—she always forgets her laptop charger. Sometimes she calls me after reaching her room to say she left her charger in college, so after college closes I go and get it; other times I can't go, so I ask my friends to get it from her room and hand it to me so I can give it to her.",
      },
      {
        id: 'waterbottle',
        label: 'Waterbottle',
        objectImage: '/assets/objects/scene-1/waterbottle.png',
        hitbox: { left: 80.8, top: 87.6, width: 3.6, height: 10.4 },
        wording:
          'I remember she told me to buy a water bottle, though she leaves it in college most of the time. Later, when I got a cold, she gave me hot water in that bottle and it literally helped me heal—though I still wonder if the water bottle is for her or me, because in the last couple of weeks it has been with me more than in her hands.',
      },
    ],
  },
  {
    id: 'scene-2',
    number: 2,
    title: 'Coffee Mornings at Seyon',
    subtitle: 'Extra sugar in one cup, palkova buns, and warm breakfasts shared.',
    fullImage: '/full-image/2.png',
    objectSheetImage: '/objects/2.png',
    overviewMessage:
      'Sweetened coffee, famous palkova buns, and morning samosas turned simple cafe stops into comfort rituals.',
    objects: [
      {
        id: 'coffee',
        label: 'Coffee',
        objectImage: '/assets/objects/scene-2/coffee.png',
        hitbox: { left: 30.2, top: 73.6, width: 6.4, height: 9.4 },
        wording:
          "Our friendship had a great connection with coffee, and we probably had it at a shop called Seyon. Sometimes it's our breakfast—she likes adding more sugar, so whenever I order I ask for one with added sugar and one normal, and in the evening when she has a headache she invites me to join her for a cup of coffee.",
      },
      {
        id: 'bun',
        label: 'Bun',
        objectImage: '/assets/objects/scene-2/bun.png',
        hitbox: { left: 35.8, top: 52.6, width: 6.4, height: 8.0 },
        wording:
          "Palkova bun is famous at Seyon. I didn't like it initially, but I noticed she buys it frequently for breakfast some days, and one day I tasted it too—it's really pretty good, just like our friendship.",
      },
      {
        id: 'samosa',
        label: 'Samosa',
        objectImage: '/assets/objects/scene-2/samosa.png',
        hitbox: { left: 79.8, top: 79.4, width: 6.8, height: 8.6 },
        wording:
          "She also likes samosa and vadai. Some days when she goes to place an order, she buys samosa for herself and gets me vadai because she cares a lot for me; since I probably don't eat anything in the morning, she buys food for me.",
      },
    ],
  },
  {
    id: 'scene-3',
    number: 3,
    title: 'RS Puram Walks & Street Cravings',
    subtitle: 'Opposite tastes in street food, same laughter down every lane.',
    fullImage: '/full-image/3.png',
    objectSheetImage: '/objects/3.png',
    overviewMessage:
      'From social-media boutique hunts to evening walks for pani puri and momos, opposites somehow clicked seamlessly.',
    objects: [
      {
        id: 'boutique',
        label: 'Boutique',
        objectImage: '/assets/objects/scene-3/boutique.png',
        hitbox: { left: 16.5, top: 25.0, width: 22.8, height: 34.0 },
        wording:
          "She likes shopping a lot, not to show off, but because she enjoys exploring shops she sees on social media. I remember we both went to a shop in RS Puram without knowing the exact location, yet we still went—she doesn't buy everything, she checks every costume, picks 5 to 10, tries them on, and then buys the best 2 or 3, which is a crazy and unique shopping strategy.",
      },
      {
        id: 'pani-puri',
        label: 'Pani puri',
        objectImage: '/assets/objects/scene-3/pani-puri.png',
        hitbox: { left: 75.8, top: 38.2, width: 12.6, height: 27.6 },
        wording:
          "She likes pani puri a lot, whereas in contrast I don't like it at all. Some days after fasting she goes straight to that shop for a plate, and earlier she used to eat pani puri at least three times a week before going to academic centers to learn programming.",
      },
      {
        id: 'momos-van',
        label: 'Momos van',
        objectImage: '/assets/objects/scene-3/momos-van.png',
        hitbox: { left: 30.8, top: 59.0, width: 17.5, height: 37.2 },
        wording:
          "She likes momos a lot—especially chicken fried momos. When she gets bored, she sometimes calls for an evening walk with me and sometimes two other friends. She loves fast food while I don't like it at all, yet we are best friends—crazy how our friendship brought us together till now.",
      },
    ],
  },
  {
    id: 'scene-4',
    number: 4,
    title: 'The Memory Wall & Little Treasures',
    subtitle: 'Polaroids, gate waits, sweet surprises, and quiet resilience.',
    fullImage: '/full-image/4.png',
    objectSheetImage: '/objects/4.png',
    customPhotoSlotKey: 'scene4',
    overviewMessage:
      'Every snapshot, forgotten ID card, sweet box, and mended heel carried the little details that reveal who she truly is.',
    objects: [
      {
        id: 'polaroid-photo',
        label: 'Polaroid photo',
        objectImage: '/assets/objects/scene-4/polaroid-photo.png',
        hitbox: { left: 26.4, top: 28.0, width: 8.0, height: 15.8 },
        wording:
          'We took this photo during a youth fest. She traveled over 300 km overnight from Tiruchendur to Coimbatore just to see Rishikanth, arrived at 5:30 AM, still reported as a volunteer at 8:30 AM in college, and waited until 6 PM to get a close snap of him—pretty interesting.',
      },
      {
        id: 'id-card',
        label: 'ID card',
        objectImage: '/assets/objects/scene-4/id-card.png',
        hitbox: { left: 35.8, top: 41.6, width: 3.8, height: 14.5 },
        wording:
          "Usually she wears her ID card every day, but once I noticed she didn't have it and asked where it was. She walked straight back toward her room—and I followed—but halfway down she slowed down, put her hand in her handbag, and found the ID inside, so we went back realizing it was with us all along! Another time she actually left it in her room, and we waited in front of the college gate while she enjoyed looking at her crush and I waited for her sister to bring the ID, while everyone stared at us like we committed a crime.",
      },
      {
        id: 'map',
        label: 'Map',
        objectImage: '/assets/objects/scene-4/map.png',
        hitbox: { left: 45.4, top: 38.0, width: 11.4, height: 24.0 },
        wording:
          "I am from Theni and she is from Tiruchendur, yet we met and became best friends. Before we got close, I felt a pull toward Lord Murugan, whom she often likes—maybe she asked for someone true, and that's why I came into her life, though I know it sounds dramatic.",
      },
      {
        id: 'group-pic',
        label: 'Group pic',
        objectImage: '/assets/objects/scene-4/group-pic.png',
        hitbox: { left: 61.8, top: 26.8, width: 10.6, height: 13.8 },
        wording:
          "This unexpected photo wasn't just the two of us, but our group when we went to the Infosys camp, where we shared Insta handles and danced on the bus—an unplanned moment, and even if the photo is blurry, I still remember those moments.",
      },
      {
        id: 'two-phones',
        label: 'Two phones',
        objectImage: '/assets/objects/scene-4/two-phones.png',
        hitbox: { left: 48.2, top: 71.2, width: 6.6, height: 5.4 },
        wording:
          'She often uses two phones, not because she is super rich, but because she loves taking pictures and wanted a good phone to capture memories. She bought an iPhone 13 along with her existing Android—using Android for calls and chats and the iPhone just for pictures—showing she made a personal investment to capture moments clearly without any showoff or attitude.',
      },
      {
        id: 'snack',
        label: 'Snack',
        objectImage: '/assets/objects/scene-4/snack.png',
        hitbox: { left: 23.6, top: 69.6, width: 7.4, height: 12.0 },
        wording:
          'I remember when she helped pack snacks for incoming freshers and volunteers were allowed to take some, she got me 4 to 5 Lotte Choco Pies and Bourbon biscuits. Another time, coming back from home after Diwali, she brought me halwa and my favorite sweet Mysurpa—not everyone remembers your favorites, and that makes her even more special to me.',
      },
      {
        id: 'heels',
        label: 'Heels',
        objectImage: '/assets/objects/scene-4/heels.png',
        hitbox: { left: 71.8, top: 76.4, width: 6.4, height: 11.6 },
        wording:
          'Whenever a campus drive happens, she wears western outfits and stands out looking great in the crowd, even though she sometimes struggles to walk properly and I worry she might fall. I also remember her favorite footwear getting cracks—she felt very bad, yet instead of buying a new one right away, she repaired it using Fevicook, showing that choosing repair over replacement is a quiet gem I noticed inside without saying it out loud.',
      },
    ],
  },
  {
    id: 'scene-5',
    number: 5,
    title: 'Mandi Heat & Late Dinners',
    subtitle: 'Fiery Kandhari spices, parotta plates, and selfless biriyani.',
    fullImage: '/full-image/5.png',
    objectSheetImage: '/objects/5.png',
    overviewMessage:
      'Spice tears, late-night dinners near college, and giving away the last biriyani—every meal had a story behind it.',
    objects: [
      {
        id: 'street-arabia',
        label: 'Street Arabia',
        objectImage: '/assets/objects/scene-5/street-arabia.png',
        hitbox: { left: 15.0, top: 0.5, width: 19.5, height: 30.0 },
        wording:
          'Street Arabia is a famous restaurant in Coimbatore where we often go for mandi, which she loves most. She orders Kandhari mandi every time, and when I tried it one day, tears ran down my eyes like a waterfall and my stomach felt like volcanic erosion—still, it remains our favorite mandi spot.',
      },
      {
        id: 'parotta',
        label: 'Parotta',
        objectImage: '/assets/objects/scene-5/parotta.png',
        hitbox: { left: 20.4, top: 41.0, width: 7.6, height: 9.4 },
        wording:
          'Near our college is a famous shop for Thoothukudi Poricha Parotta. We often go there for dinner, and she usually orders an omelette along with it.',
      },
      {
        id: 'biriyani',
        label: 'Biriyani',
        objectImage: '/assets/objects/scene-5/biriyani.png',
        hitbox: { left: 67.5, top: 23.4, width: 9.0, height: 13.8 },
        wording:
          'She likes SS Hyderabad Biriyani. Early in our friendship, I bought four biriyanis for myself and classmates, and when I texted on the way back she asked where hers was; I ended up giving her the biriyani I bought for myself, ate chicken rice that night, and got scolded by my mom for giving it away instead of buying a new one.',
      },
    ],
  },
  {
    id: 'scene-6',
    number: 6,
    title: 'Cinema Nights, Onam & Bus Rides',
    subtitle: 'Missed opening scenes, Thalapathy fans, and bus fares covered.',
    fullImage: '/full-image/6.png',
    objectSheetImage: '/objects/6.png',
    overviewMessage:
      'Whether at KG Cinemas, cheering during Onam, or holding spare bus cash, she always showed up like family.',
    objects: [
      {
        id: 'movie',
        label: 'Movie',
        objectImage: '/assets/objects/scene-6/movie.png',
        hitbox: { left: 28.0, top: 34.4, width: 11.4, height: 19.2 },
        wording:
          "The first movie we went to together was Meesaya Murukku 2 at KG Cinemas in Coimbatore with me, her, her sister, and her sister's friend. We arrived late and missed the opening scenes, and while watching she stayed busy clicking snaps and stories, yet said of course when I asked if she actually watched the movie.",
      },
      {
        id: 'onam',
        label: 'Onam text & logo',
        objectImage: '/assets/objects/scene-6/onam.png',
        hitbox: { left: 48.8, top: 72.2, width: 16.2, height: 12.2 },
        wording:
          "We became best friends around the last Onam event. I really wanted a photo together to save the memory, asked without hesitation or shyness, and got some good pictures—though with so many memories together, photos alone can't measure our friendship.",
      },
      {
        id: 'vijay',
        label: 'Vijay',
        objectImage: '/assets/objects/scene-6/vijay.png',
        hitbox: { left: 66.0, top: 30.0, width: 16.0, height: 29.8 },
        wording:
          'Thalapathy Vijay is her favorite actor, and I like him too—he might actually be the only thing we both like!',
      },
      {
        id: 'ticket',
        label: 'Ticket',
        objectImage: '/assets/objects/scene-6/ticket.png',
        hitbox: { left: 86.6, top: 88.2, width: 6.4, height: 6.4 },
        wording:
          "Whenever we go shopping or travel by bus, she always brings cash for me because I often don't have cash on hand, and she pays the fare. She treats me like her own brother and acts like a close sister at times, and her care feels unbelievable to me.",
      },
    ],
  },
  {
    id: 'scene-7',
    number: 7,
    title: 'The Quiet Kitchen & Care',
    subtitle: 'Packed lemon rice, fever rasam, and carrying everyone’s load.',
    fullImage: '/full-image/7.png',
    objectSheetImage: '/objects/7.png',
    overviewMessage:
      'Behind her exhaustion with endless chores was someone who still packed lemon rice and soup whenever I fell sick.',
    objects: [
      {
        id: 'food-containers',
        label: 'Food containers',
        objectImage: '/assets/objects/scene-7/food-containers.png',
        hitbox: { left: 21.8, top: 27.6, width: 5.8, height: 10.2 },
        wording:
          "She often packs lunch for me—especially my favorite lemon rice—which makes me feel more attached to her. She really cares about my health: when I had a fever she brought rasam, and once she brought soup I usually don't drink, which actually helped me, along with chopped fruits and hot water on some days.",
      },
      {
        id: 'dish-wash-plates',
        label: 'Dish wash plates',
        objectImage: '/assets/objects/scene-7/dish-wash-plates.png',
        hitbox: { left: 62.0, top: 22.8, width: 9.8, height: 15.2 },
        wording:
          "She often complains about room chores like dishwashing—not because she is lazy, but because her roommates go out or act super busy and leave all the work to her. Even with her tight schedule of college, evening classes, assignments, and placements, she has to do it all; I feel bad that I can't go help her, and it makes me see how hardworking and caring she is.",
      },
    ],
  },
  {
    id: 'scene-8',
    number: 8,
    title: 'Placements, Resumes & Register 041',
    subtitle: 'One resume that started it all, and drives weathered together.',
    fullImage: '/full-image/8.png',
    objectSheetImage: '/objects/8.png',
    overviewMessage:
      'What began with building a resume turned into a friendship stronger than campus rumors or tough exam blocks.',
    objects: [
      {
        id: 'zoho',
        label: 'Zoho',
        objectImage: '/assets/objects/scene-8/zoho.png',
        hitbox: { left: 73.0, top: 18.0, width: 16.6, height: 11.2 },
        wording:
          "We both went to a Zoho drive at a nearby college—she came with her friends and I came with mine, yet she joined our group, became friends with my friends, and we stayed together while everyone teased me once comfortable. Unfortunately, two of my classmates made Round 2 so I had to stay and wait with them while letting her return to her room; even when plans don't go our way, I accept it and she understands.",
      },
      {
        id: 'resume',
        label: 'Resume',
        objectImage: '/assets/objects/scene-8/resume.png',
        hitbox: { left: 30.8, top: 52.4, width: 13.2, height: 21.6 },
        wording:
          "A resume played a key role in our friendship because we got close after she asked me to build her resume and soon became best friends. Even when college suspected we were a couple, we knew what we had—a friendship that isn't easy for everyone to find and feels like God's blessing.",
      },
      {
        id: 'we-are-hiring',
        label: 'We are hiring',
        objectImage: '/assets/objects/scene-8/we-are-hiring.png',
        hitbox: { left: 12.6, top: 42.0, width: 13.2, height: 13.6 },
        wording:
          "For placement drives, most companies weren't core-based or very good. I told her to prepare for the drive, and even though she had no interest in the roles or companies, she still participated because of the management.",
      },
      {
        id: '041',
        label: '041',
        objectImage: '/assets/objects/scene-8/041.png',
        hitbox: { left: 80.0, top: 57.6, width: 10.2, height: 16.2 },
        wording:
          'With register number 041, she sat alone in a different block from the rest of her class during exams and felt bored without anyone around. That number came with both struggles and perks—like doing presentations or submissions later—making it feel like both heaven and hell.',
      },
    ],
  },
  {
    id: 'scene-9',
    number: 9,
    title: 'Colors, Sports & Tailor Laughs',
    subtitle: 'Kids’ gifts, snake-spotted pickleball, red sarees, and a hammer.',
    fullImage: '/full-image/9.png',
    objectSheetImage: '/objects/9.png',
    overviewMessage:
      'From buying presents for little kids to tailor-shop laughs and vibrant festival sarees, joy followed wherever she went.',
    objects: [
      {
        id: 'kids',
        label: 'Kids',
        objectImage: '/assets/objects/scene-9/kids.png',
        hitbox: { left: 20.6, top: 73.2, width: 13.0, height: 22.2 },
        wording:
          "She loves kids a lot—I know names like Avanthika and Riya—and she finds special kids' stores on social media to buy gifts, dresses, and more for them before heading home. Making little kids happy feels like an angel's act and earns my respect.",
      },
      {
        id: 'pickleball',
        label: 'Pickleball',
        objectImage: '/assets/objects/scene-9/pickleball.png',
        hitbox: { left: 35.2, top: 18.8, width: 7.4, height: 8.4 },
        wording:
          "We didn't know much about pickleball, yet one day we booked it and started playing; she didn't like it at first, then started enjoying it until spotting a snake near the net and asking why we couldn't play again. She also paid for a yearly gym membership, went with peak motivation for a week before getting busy with schedules—she's active and already fit, so I don't understand why she feels she needs to lose weight.",
      },
      {
        id: 'saree',
        label: 'Saree',
        objectImage: '/assets/objects/scene-9/saree.png',
        hitbox: { left: 68.8, top: 48.4, width: 13.6, height: 37.8 },
        wording:
          "I won't forget her red saree from the Onam event because the day before we searched all over Coimbatore for a lavender or pink lining cloth, pulled shades at a shop to find the right one, and had her friend's father stitch it for a Kerala-style set mundu. The next day she wore a red saree instead because the other didn't turn out right, which made her stand out uniquely in college and look great.",
      },
      {
        id: 'hammer',
        label: 'Hammer',
        objectImage: '/assets/objects/scene-9/hammer.png',
        hitbox: { left: 85.0, top: 29.0, width: 4.4, height: 11.6 },
        wording:
          "There's a funny story behind a hammer from the day we went to a tailor shop to fit a dress for a function, and the tailor aunty gave me a hammer to break side stones so stitching would be faster. When she took the hammer and broke them herself, I realized I didn't have the mental confidence that day because I was nervous about breaking something or spoiling her dress—an embarrassing yet fun and memorable moment.",
      },
    ],
  },
  {
    id: 'scene-10',
    number: 10,
    title: 'Dreams, Framed Shades & Forever',
    subtitle: 'Her passion for makeup, an unplanned frame, and one final letter.',
    fullImage: '/full-image/10.png',
    objectSheetImage: '/objects/10.png',
    customPhotoSlotKey: 'scene10',
    overviewMessage:
      'Every room led us here—to self-care dreams, matching shades in a frame, and a friendship touched by grace.',
    objects: [
      {
        id: 'beauty-products',
        label: 'Beauty products',
        objectImage: '/assets/objects/scene-10/beauty-products.png',
        hitbox: { left: 67.0, top: 52.2, width: 11.2, height: 10.6 },
        wording:
          'Her outfits and appearance show she takes good care of herself. She shared that her dream was to be a makeup artist before being pushed into CS, and she gets facials before events—something I used to think was a luxury, but now understand is helpful self-care.',
      },
      {
        id: 'photo-frame',
        label: 'Photo frame',
        objectImage: '/assets/objects/scene-10/photo-frame.png',
        hitbox: { left: 27.4, top: 52.2, width: 4.6, height: 9.0 },
        wording:
          'This is the Onam photo I mentioned earlier—a rare, unplanned moment where we still wore matching shades, quietly showing how close our friendship is.',
      },
      {
        id: 'letter',
        label: 'Letter',
        objectImage: '/assets/objects/scene-10/letter.png',
        hitbox: { left: 47.0, top: 64.0, width: 5.2, height: 6.2 },
        wording:
          "We have many more shared memories beyond these, and becoming best friends feels like God's grace. I value this friendship and hope we can keep it forever with God's blessings.",
      },
    ],
  },
];

/**
 * Exact fix check for Scene 8 `we-are-hiring` & Scene 1 `waterbottle`:
 * All wordings match `full script.docx` / `wordings/scene *.docx`.
 */
export const ENDING_LETTER_DATA = {
  salutation: 'Dear Swetha,',
  dateLabel: 'From Stranger to Best friends — Through Every Room in Coimbatore',
  paragraphs: [
    'Looking back across these ten rooms, it amazes me how the smallest everyday things—a forgotten laptop charger, extra sugar in Seyon coffee, waiting outside the college gate, or a rainy auto ride for a report—became memories I never want to lose.',
    'Even when our tastes were complete opposites, from pani puri and spicy Kandhari mandi to quiet habits and big dreams, you never stopped caring—packing lemon rice, bringing hot water and rasam, remembering Mysurpa and bourbon biscuits, or mending things with quiet grace instead of throwing them away.',
    "Photos can never capture the full depth of what we share, and no matter what people around us assumed, we know the true value of our bond. As college ends and life moves us forward, I want to make you one honest promise: I will always stand by you in every situation as your biggest well-wisher, someone you can count on anytime, and a good best friend for life. 🤝✨",
  ],
  signOff: 'Always cheering for you,',
  signature: 'Kevin',
};

export const POST_CREDITS_CARDS = [
  { label: 'Chapters Explored', value: '10 Rooms • 39 Memories' },
  { label: 'Made With', value: 'Gratitude, inside jokes & midnight rides' },
  { label: 'Cities Connected', value: 'Theni ↔ Coimbatore ↔ Tiruchendur' },
  { label: 'Dedicated To', value: 'A friendship meant to stay forever' },
];
