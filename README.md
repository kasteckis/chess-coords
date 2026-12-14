# Learn Chess Coordinates
<b>What is it?</b>

Basically, I like Chess and whenever I'm watching some chess tournament and commentators are going "ROOK TO A4 LOOKS PROMISING, BUT THEN KNIGHT TO D6 CREATES A FORK ON C8 AND E4" I cannot simply visualize the position that fast. So I created this website, where I can spend couple minutes a day and try to improve "faster visualization of the chess coordinates" in my head. ¯\_(ツ)_/¯

# What has been used?
1. Next.js 16 (React 19)
2. Formik + Yup (forms)

Requirements:
1. Node.js 20.9 or newer
2. npm

# Setup locally
1. `npm install`
2. `npm run dev`
3. Access the website via `localhost:3000`

# Other commands
1. `npm run build && npm start` - production build
2. `npm run lint` - lint the code

# Project structure
1. `app/` - Next.js App Router entry (layout, page, global styles)
2. `components/game/` - game screen and start game dialog
3. `components/board/` - chess board and squares
4. `components/ui/` - reusable UI pieces (button, modal, chip group)
5. `lib/` - game logic and coordinate helpers
