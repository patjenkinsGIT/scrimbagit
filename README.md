# My Git Practice Site

A small website I'm using to practice **Git** and **GitHub** while taking the Scrimba course.

## What's in here

| File | What it does |
| --- | --- |
| `index.html` | The page structure |
| `css/styles.css` | Colors, layout, and fonts |
| `js/script.js` | Makes the page interactive |
| `git-notes.md` | My running notes on Git commands |
| `.gitignore` | Files Git should not track |

## How to view it

Open `index.html` in your browser. No install or build step needed.

## Features

- Click a lesson in **Course Progress** to mark it done
- Click **Say hello** for a greeting
- The footer year updates automatically

## To do

- [ ] Add an "About me" photo
- [ ] Add a new page and link to it
- [ ] Try making a change on a branch

## Checking Git and GitHub Status

```zsh
git --version; git config --global user.name; git config --global user.email >/dev/null && echo "email set"; gh --version 2>/dev/null | head -1; gh auth status 2>&1 | head -3
```
## Bootstrapping GIT

Where things stand at the beginning: A folder isn't a Git repository yet, so you're starting from scratch. 

Your machine is ready: If Git is installed (Checking GIT and GitHub Status), and your name and email are set, and the GitHub CLI is logged in, you should be good

Your first steps, which you can type yourself in the VS Code terminal:

```zsh
git init
git status            # see the untracked files
git add .
git commit -m "Initial commit: practice site"
git log --oneline
```
To get the code onto GitHub, make an empty repo on github.com (no README, since you already have one). Then run:

```zsh
git branch -M main
git remote add origin https://github.com/[your-git-account]/[repo-name].git
git push -u origin main
```
