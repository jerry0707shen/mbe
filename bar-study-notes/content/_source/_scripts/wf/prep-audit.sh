#!/bin/bash
# prep-audit.sh <subject> — build the digest, generate and dry-run the audit script.
set -e
subject=$1
cd /home/user/mbe/bar-study-notes && node content/_source/_scripts/digest.mjs "$subject" | tail -1
cd /tmp/claude-0/s/947319725202/scratchpad/wf
python3 mkcomplete.py audit "$subject"
node _run6.mjs "audit-$subject.js" | tail -3 | cut -c1-300
