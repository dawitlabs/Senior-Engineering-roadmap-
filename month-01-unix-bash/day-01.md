# Day 1 — Unix streams

## Objectives
Understand stdin (0), stdout (1), stderr (2), pipes and redirection.

## Experiment
Run `printf '%s\n' beta alpha beta | sort | uniq -c`. Predict output before running. Explore `man bash`, `man find`, `/dev/null`, and `/proc/self/fd`.

## Challenge
Find the five largest regular files recursively in your home directory. Handle spaces and unusual filenames. Explain permissions and errors. Avoid destructive commands.

## Quiz
1. Does a pipe normally carry stderr?
2. Why does uniq need adjacent duplicates?
3. What is the difference between > and >>?
4. What happens when a pipeline consumer exits early?

## Evidence
Record your command, output (redact private paths), edge cases and explanation. Ask for review before moving on.
