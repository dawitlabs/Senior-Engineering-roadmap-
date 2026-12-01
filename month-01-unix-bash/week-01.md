# Week 1: Unix fundamentals

## Day 1 — Streams
Complete day-01.md. Predict pipe output and solve the file-size challenge.

## Day 2 — Files and metadata
Explore stat, ls -li, file, hard links and symbolic links in a temporary directory. Explain inode identity and why file size differs from allocated blocks. Challenge: identify duplicate inode references without deleting files.

## Day 3 — Redirection and descriptors
Compare `2>&1` ordering, append versus truncate, and descriptor duplication. Use a temporary directory. Challenge: capture stdout and stderr separately and preserve exit status.

## Day 4 — Pipelines and status
Explore PIPESTATUS, pipefail, SIGPIPE and grep exit codes. Challenge: build a pipeline that distinguishes no matches from read errors.

## Day 5 — Text processing
Read grep, sort, uniq, cut and awk manuals. Generate synthetic logs and compute error frequencies. Test empty input, spaces and malformed lines.

## Day 6 — Practical exam
Build a read-only log analyzer CLI. Accept a file argument, reject unreadable files, count levels, report malformed lines, document assumptions, and test at least five cases. Explain every pipeline stage without AI. Record results in PROGRESS.md.
