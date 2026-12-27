/* =====================================================================
   OUR STORY: everything personal lives in this one file.

   PHOTOS   Easiest way: keep each file name and replace the picture in
            assets/images/ with yours. Or change the file name here.
   VIDEOS   Put MP4 files in assets/videos/ and write the file name in
            "video". No video? Leave it '' and the player turns the
            photos into a moving film with the same controls.
   focus    Which part of a photo to keep when it is cropped,
            e.g. '50% 30%' (left-right, top-bottom).
   ===================================================================== */
window.OUR_STORY = {

  names: { me: '', her: 'Babe' },        // e.g. { me: 'Josh', her: 'Babe' }. An empty "me" shows "Me".

  profiles: {
    me:  { label: 'My Profile',  image: 'profile-me.jpg' },
    her: { label: 'Her Profile', image: 'profile-her.jpg' }
  },

  /* Only use a song file you are allowed to use. Save it as assets/music/our-song.mp3.
     Until that file exists, the site plays the placeholder instead. */
  music: {
    title: 'It’s So Hard to Belong',
    artist: '',                          // the singer's name
    file: 'our-song.mp3',
    cover: 'album-cover.png',
    placeholder: { title: 'Id Really Love to See You Tonight ', artist: 'England Dan & John Ford Coley', file: 'placeholder-canon.mp3' }
  },

  /* ---------- the big film on the home page ---------- */
  featured: {
    title: 'US: ANOTHER YEAR, ANOTHER CHAPTER',
    image: 'IMG_3234.jpg', focus: '70% 50%',
    tags: ['Romance', 'Drama', 'Memories', '2026'],
    desc: 'Two souls, finding their way through the same beautiful story. Countless moments, each becoming a memory worth keeping. And as the pages turn, our forever continues to unfold. ❤️',
    video: '',                           // e.g. 'us-montage.mp4'
    /* used for the film when there is no video: 'S1E1' means that episode's photo, or give a file name */
    photos: ['IMG_3234.jpg', 'S1E1', 'S1E2', 'S2E1', 'S2E4', 'S3E1', 'S3E2', 'S4E1', 's4e4-doing-nothing.jpg', 's2e2-the-long-way-home.jpg', 's3e1-by-the-sea2.jpg', 's2e3-movie-night.png'],
    captions: ['', 'It started at the office.', 'Our First Concert.', 'Our First Date.', 'Our Movie Night.', 'By the sea.', 'Everywhere, really.', 'You laughed at my worst jokes.']
  },

  /* ---------- the series ---------- */
  series: { title: 'OUR STORY', image: 's5e4-still-you.jpg', desc: 'Two officemates. One long-running story. No plans to end it.' },

  seasons: [
    { title: 'The Beginning', episodes: [
      { title: 'Same Office',        image: 's1e1-same-office.jpg',        desc: 'Two desks. One ordinary workday that wasn’t.', video: '' },
      { title: 'First Concert Together', image: 's1e2-the-teasing.jpg',        desc: 'A night of music, a lifetime of memories, and my favorite person beside me.', video: '' },
      { title: 'Coffee Break',       image: 's1e3-coffee-break.jpg',       desc: 'Any excuse to talk for five more minutes.', video: '' },
      { title: 'Bowling together',      image: 's1e4-first-message.jpg',      desc: 'Fun, Bowl, and foods', video: '' } ] },
    { title: 'Getting Closer', episodes: [
      { title: 'The First Date',     image: 's2e1-first-date.jpg',         desc: 'Nervous, happy, and pretending not to be.', video: '' },
      { title: 'My Moon',  image: 's2e2-the-long-way-home.jpg',  desc: 'If I could wish upon a thousand stars, Id still choose my favorite moon.', video: '' },
      { title: 'Movie Night',        image: 's2e3-movie-night.png',        desc: 'I couldn’t tell you what the movie was about.', video: '' },
      { title: 'Movie Together',       image: 's2e4-one-umbrella.jpg',       desc: 'We came to watch a love story, but little did I know, my favorite one was sitting beside me.', video: '' } ] },
    { title: 'Adventures Together', episodes: [
      { title: 'By the Sea',         image: 's3e1-by-the-sea.jpg',         desc: 'Salt in the air, waves at our feet, and a moment Id wish to last forever.', video: '' },
      { title: 'Higher Ground',      image: 's3e2-higher-ground.jpg',      desc: 'Worth every step, and every complaint.', video: '' },
      { title: 'In the Wilderness',         image: 's3e3-wrong-turn.jpg',         desc: 'Lost, with the right person.', video: '' },
      { title: 'Framed Forever',        image: 's3e4-window-seat.jpg',        desc: 'My favorite frame, because youre the beautiful story within it.', video: '' } ] },
    { title: 'The Little Things', episodes: [
      { title: 'Cringe Comedy Special', image: 's4e1-cringe-comedy.jpg',   desc: 'My worst jokes. Your real laugh.', video: '' },
      { title: 'Dinner for Two',     image: 's4e3-dinner-for-two.jpg',     desc: 'Nothing fancy. Exactly right.', video: '' },
      { title: 'Road Trip',      image: 's4e4-doing-nothing.png',      desc: 'A full day of it. Would do it again.', video: '', focus: '35% 60%' } ] },
    { title: 'Still Choosing You', episodes: [
      { title: 'Our First Tease',     image: 's1e1-same-office.jpg',     desc: 'Where they First Tease us.', video: '', focus: '58% 60%' },
      { title: 'Our First', image: 'IMG_0597.jpg', desc: 'Our First date at Rhamzas, The Cake, You, and Me :)', video: 'placeholder-clip.mp4', focus: '38% 60%' }] },
    { title: 'The Next Chapter', episodes: [
      { title: 'Ten, Nine, Eight',   image: 's6e1-ten-nine-eight.jpg',     desc: 'The last few seconds of a year I loved.', video: '' },
      { title: 'Where to Next?',     image: 's6e2-where-to-next.jpg',      desc: 'Two seats. Destination to be decided.', video: '' },
      { title: 'New Places',         image: 's6e3-new-places.jpg',         desc: 'Somewhere we haven’t been yet.', video: '', focus: '30% 60%' },
      { title: 'To Be Continued',    image: 's6e4-to-be-continued.jpg',    desc: 'No finale planned.', video: '' } ] }
  ],

  /* ---------- the Movies page ---------- */
  movies: [
    { id: 'office',    title: 'Office Hours',             image: 's1e1-same-office.jpg', tags: ['Romance', 'Workplace'], desc: 'Everyone in the room knew. Except the two of us.', photos: ['S1E1', 'S1E2', 'S1E3', 'S1E4'], video: '' },
    { id: 'cringe',    title: 'Cringe: The Movie',        image: 's4e1-cringe-comedy.jpg', tags: ['Comedy', 'Unfortunately Real'], desc: 'One man. Terrible jokes. One woman who laughs anyway.', photos: ['S4E1', 'S1E2', 'S3E3'], video: '' },
    { id: 'away',      title: 'Somewhere With You',       image: 's3e1-by-the-sea.jpg', tags: ['Adventure', 'Travel'], desc: 'The place never mattered that much.', photos: ['S3E1', 'S3E2', 'S3E3', 'S3E4'], video: '' },
    { id: 'nothing',   title: 'Road trip',   image: 's4e4-doing-nothing.png', focus: '35% 60%', tags: ['Slice of Life', 'Cozy'], desc: 'No plot. Five stars.', photos: ['S4E4', 'S4E3', 'S5E1'], video: '' }
  ],

  /* ---------- home page rows: 'S1E1' for an episode, or a movie id ---------- */
  continueWatching: { S5E2: 0.45, office: 0.7, S4E3: 0.3, S2E4: 0.85, S3E4: 0.15 },   // starting progress, 0 to 1
  rows: [
    { title: 'Because You Are My Favorite Person', poster: true, items: ['S5E4', 'S4E1', 'S2E1', 'S3E1', 'S4E4', 'S1E3', 'S5E1', 'S2E4'] },
    { title: 'Our Love Story', items: ['S1E1', 'S1E2', 'S1E4', 'S2E1', 'S2E2', 'S5E2', 'S5E4'] },
    { title: 'Top Moments of 2026', top: true, items: ['S5E2', 'S3E1', 'S4E1', 'S3E2', 'S2E4', 'S3E4', 'S6E1'] },
    { title: 'My Favorite Episodes', items: ['S4E2', 'S4E1', 'S3E3', 'S4E4', 'S2E3', 'S4E3', 'S1E3'] },
    { title: 'Movies About Us', poster: true, items: ['office', 'cringe', 'away', 'reminders', 'nothing'] }
  ],

  comingSoon: [
    { id: 'soon-adventures', title: 'Future Adventures', image: 's6e2-where-to-next.jpg', desc: 'We pick a place. We go. We get a little lost.' },
    { id: 'soon-firsts',     title: 'New Firsts',        image: 's6e3-new-places.jpg', focus: '30% 60%', desc: 'Things neither of us has tried. Together.' },
    { id: 'soon-memories',   title: 'More Memories',     image: 's5e1-the-quiet-days.jpg', focus: '58% 60%', desc: 'Same two leads. All new episodes.' },
    { id: 'soon-chapter',    title: 'Our Next Chapter',  image: 's6e4-to-be-continued.jpg', desc: 'Season 2027. Still us.' }
  ],

  /* ---------- the New Year special and the end credits ---------- */
  newYear: {
    title: 'HAPPY NEW YEAR, BABE', image: 'new-year.jpg',
    photo: 'new-year.jpg',               // your best photo together: the big reveal
    desc: 'Ten seconds. Two people. One brand new year.',
    midnight: '2027-01-01T00:00:00',     // the live countdown, in the viewer's own time zone
    lines: ['Another year.', 'Another chapter.', 'Still us.'],
    finale: 'HAPPY NEW YEAR, BABE.'
  },
  credits: [                             // small roles that roll before the end
    ['Our officemates', 'as the ones who knew first'],
    ['Jokes written by', 'the one who should stop'],
    ['Laughs provided by', 'the one who never did'],
    ['Reminders by', 'you, always you']
  ]
};
