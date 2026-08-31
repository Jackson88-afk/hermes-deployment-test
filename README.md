# SpellingBeast 🐻

A tiny spelling-practice webapp — built as a starter / practice project.

Click **🔊 Play pronunciation** to hear the current word using the browser's built-in English speech synthesis.

## Run it
No build step, no dependencies. Just open `index.html` in a browser:

```
open index.html
```

Or serve it locally:

```
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Structure
```
SpellingBeast/
├── index.html      # markup
├── css/
│   └── style.css   # styles
├── js/
│   └── app.js      # game logic
└── README.md
```

## To-do (ideas for practice)
- [ ] Add a word list file (JSON) instead of a hardcoded array
- [ ] Track high score in localStorage
- [ ] Add audio pronunciation
- [ ] Add difficulty levels
