#!/bin/bash
# prep-post.sh <run-name> <run-id> <parts> — generate and dry-run the post-write scripts and the audit script of a subject.
set -e
cd /tmp/claude-0/s/947319725202/scratchpad/wf
name=$1; run=$2; parts=$3
base=${name#run-}
subject=${base%-a}; subject=${subject%-b}
python3 mkpost.py "$name" "$run" "$parts" | cut -c1-400
for k in $(seq 1 "$parts"); do
  echo "--- dry run post-$base-$k.js"
  node _run5.mjs "post-$base-$k.js" | tail -2 | cut -c1-300
done
