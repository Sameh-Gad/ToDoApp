# To-Do App

A task list built with vanilla JavaScript. Tasks are saved in the browser with localStorage, so they survive a refresh.

A small JavaScript practice project focused on DOM manipulation and persistent task management using Local Storage.

## Features

- Add tasks with the button or the Enter key, duplicates are rejected
- Click a task to mark it finished, delete single tasks with a confirmation
- Finish all and delete all actions
- Live counters for total and completed tasks
- SweetAlert2 dialogs for warnings and confirmations

## Tech stack

HTML5 · CSS3 · JavaScript · localStorage · [SweetAlert2](https://sweetalert2.github.io/) (CDN)

## Run locally

No build step and no dependencies. Clone the repository and open `index.html`, or serve the folder:

```bash
git clone https://github.com/Sameh-Gad/ToDoApp.git
cd ToDoApp
python3 -m http.server 5500
```

Then open http://localhost:5500.

## Project structure

```text
ToDoApp/
├── index.html
├── main.js      # app logic
└── style.css
```
