# ILM app – Chapter 1: Counting

8 lessons, 46 questions, in English and Urdu. Each question is based on one from the ILM bank (`from` in
`src/chapter.ts` is its ID) and has new pictures, wording and interaction.

    npm install      # first time only
    npm run dev      # open http://localhost:5173
    npm test         # answers, bee puzzles, placing
    npm run build    # production files in dist/

To try it on a phone or tablet on the same Wi-Fi: `npm run dev -- --host`, then open the "Network" address.

| File | What it holds |
|---|---|
| `src/chapter.ts` | Lessons, questions, all English and Urdu wording |
| `src/Views.tsx` | How each kind of question looks and reacts |
| `src/Pen.tsx` | Pen, highlighter and eraser layer |
| `src/Scene.tsx`, `src/MapView.tsx` | The map in sliding layers; dragging, wheel and little map |
| `src/Tiles.tsx` | Islamic geometric tessellations, built from polygons |
| `src/Room.tsx`, `src/art.tsx` | Lesson room, objects, hands, the markhor (all original, drawn in code) |
| `src/Lesson.tsx`, `src/App.tsx` | Lesson screen, map |
| `src/honey.ts`, `src/place.ts` | Bee puzzle solver, placing objects without overlaps |

Progress is stored only in the browser until accounts are added. Voice uses the device's own voices.
