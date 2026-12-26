# OUR STORY

A private streaming site for two. Plain HTML, CSS and JavaScript: no build step.

## Put it online (Vercel)
1. Unzip this folder.
2. On vercel.com choose Add New > Project and upload or import the folder. Framework: **Other**. No build command.
3. Open the link on your phone.

To try it on a computer first, run `npx serve` in this folder and open the address it shows.

## Make it yours
**Photos.** Replace a file in `assets/images/` with your photo, keeping the same file name (JPG).
iPhone photos may be HEIC, so export them as JPG first. About 1600 px wide keeps the site fast.

| File | Used for |
|---|---|
| `hero.jpg` | Big banner and opening shot of the film |
| `new-year.jpg` | The big reveal in the New Year special |
| `album-cover.jpg` | Music player artwork |
| `profile-me.jpg`, `profile-her.jpg` | Profiles and "Starring" credits |
| `s1e1-same-office.jpg` | S1E1 Same Office |
| `s1e2-the-teasing.jpg` | S1E2 The Teasing Begins |
| `s1e3-coffee-break.jpg` | S1E3 Coffee Break |
| `s1e4-first-message.jpg` | S1E4 First Message |
| `s2e1-first-date.jpg` | S2E1 The First Date |
| `s2e2-the-long-way-home.jpg` | S2E2 The Long Way Home |
| `s2e3-movie-night.jpg` | S2E3 Movie Night |
| `s2e4-one-umbrella.jpg` | S2E4 One Umbrella |
| `s3e1-by-the-sea.jpg` | S3E1 By the Sea |
| `s3e2-higher-ground.jpg` | S3E2 Higher Ground |
| `s3e3-wrong-turn.jpg` | S3E3 Wrong Turn |
| `s3e4-window-seat.jpg` | S3E4 Window Seat |
| `s4e1-cringe-comedy.jpg` | S4E1 Cringe Comedy Special |
| `s4e2-reminder.jpg` | S4E2 Friendly Reminder |
| `s4e3-dinner-for-two.jpg` | S4E3 Dinner for Two |
| `s4e4-doing-nothing.jpg` | S4E4 Doing Nothing |
| `s5e1-the-quiet-days.jpg` | S5E1 The Quiet Days |
| `s5e2-merry-christmas.jpg` | S5E2 Merry Christmas, Babe |
| `s5e3-what-i-wrote-you.jpg` | S5E3 What I Wrote You |
| `s5e4-still-you.jpg` | S5E4 Still You |
| `s6e1-ten-nine-eight.jpg` | S6E1 Ten, Nine, Eight |
| `s6e2-where-to-next.jpg` | S6E2 Where to Next? |
| `s6e3-new-places.jpg` | S6E3 New Places |
| `s6e4-to-be-continued.jpg` | S6E4 To Be Continued |

**Names, titles, captions.** All in `assets/config.js`.

**Videos.** Put MP4 files (H.264) in `assets/videos/`, then write the file name in `video` in `assets/config.js`.
For the featured film, set `featured.video`, for example `'us-montage.mp4'`.
If a title has no video, the player makes a moving film from its photos. `placeholder-clip.mp4` is a sample.

**Song.** Save an MP3 you have the right to use as `assets/music/our-song.mp3`, then check the title and artist in `assets/config.js`.
Until then a placeholder recording of Pachelbel's Canon plays.

## Phones
Music starts after the first tap (choosing a profile). If the phone blocks it, the play button in the music bar pulses: tap it.
iPhones only change volume with the side buttons.

## Privacy
The site asks search engines not to list it, but anyone with the link can open it. The profile screen is not a password.
