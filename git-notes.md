# Git Notes

My notes from the Scrimba Git & GitHub course. I'll add to this as I go.

## Setup (one time)

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global fetch.prune true   # git fetch/pull remove origin/ branches deleted on GitHub
```

**Global ignore file:** `~/.config/git/ignore` applies to every repo on my Mac (I added `.DS_Store` there).
Git reads it automatically. Don't set `core.excludesfile`, or Git stops reading this file.

## Everyday commands

| Command | What it does |
| --- | --- |
| `git init` | Start tracking a folder with Git |
| `git status` | See what has changed |
| `git add <file>` | Stage a file for the next commit |
| `git add .` | Stage everything that changed |
| `git commit -m "message"` | Save a snapshot with a message |
| `git log --oneline` | See the commit history |
| `git diff` | See what changed but isn't staged yet |

## Working with GitHub

```bash
git remote add origin <repo-url>
git push -u origin main
git pull
```

## Pull request workflow

**On my Mac: make the branch**

```bash
git switch main
git pull                          # start from the latest main
git switch -c <branch>
# ...make changes...
git add <files>
git commit -m "message"
git push -u origin <branch>       # -u only the first time a branch is pushed
```

**On GitHub: open and merge the PR**

1. Use the yellow **Compare & pull request** banner on the repo home page (only shows for about an hour after a push), or run `gh pr create --fill`.
2. Check the base is `main` and the compare is `<branch>`.
3. Review **Files changed**.
4. **Merge pull request** → **Confirm merge** → **Delete branch**.

**Back on my Mac: sync and clean up**

```bash
git switch main
git pull                          # brings down the merge (fetch.prune removes origin/<branch>)
git branch -d <branch>            # delete my local copy of the branch
```

**Checking PRs from the terminal**

| Command | What it does |
| --- | --- |
| `gh pr list --state all` | List PRs, including merged ones |
| `gh pr view <number>` | Show a PR's details |
| `gh pr diff <number>` | Show a PR's changes |
| `gh pr merge <number> --merge --delete-branch` | Merge a PR from the terminal |

## Things I learned

> Add your own takeaways here after each lesson.

1.
2.
3.
