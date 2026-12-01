# Engineering toolbox

Install only tools needed for the current month. On Arch, inspect packages with pacman -Ss before installing. Read manuals and record tool versions.

- Shell: bash, shellcheck, bats, jq, awk, sed, ripgrep, findutils.
- Build: gcc, clang, make, cmake, zig, binutils, pkgconf.
- Debug: gdb, strace, ltrace, readelf, objdump, nm, sanitizers, valgrind.
- Performance: perf, time, hyperfine, flamegraphs.
- Networking: ip, ss, dig, curl, tcpdump, Wireshark, socat. Capture only authorized traffic.
- Storage: sqlite3, psql, fio (use disposable files only).
- Collaboration: git, git bisect, git blame, git worktree.

For every tool: know the problem it solves, run a small experiment, explain output, record limitations.
