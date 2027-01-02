#!/bin/bash
# waitready.sh <name…> — return as soon as one of the named rewrite workflows has all its writer results.
cd /tmp/claude-0/s/947319725202/scratchpad/wf
for i in $(seq 1 110); do
  out=$(python3 postcheck.py "$@" 2>/dev/null | grep '^READY')
  if [ -n "$out" ]; then echo "$out"; date -u; exit 0; fi
  sleep 50
done
echo "none ready yet"; python3 postcheck.py "$@" | grep -v "finished after\|in flight" | cut -c1-200; date -u
