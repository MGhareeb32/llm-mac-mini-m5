#!/bin/zsh
m=$1; d=/tmp/bm-task-$2; out=$3
cd $d
s=$(python3 -c 'import time;print(time.time())')
if [ "$2" = sonnet ] || [ "$2" = haiku ]; then
  omp -p --mode json --model "$m" --thinking high --offline --no-extensions --no-skills --no-rules --no-lsp --no-title --no-session --tools read,grep,glob,edit,write "$(cat $out/task.txt)" > $out/$2.jsonl 2> $out/$2.err
else
  sandbox-exec -f /tmp/bm-role.sb env -i HOME=/tmp/bm-home PATH="$PATH" TERM=xterm LANG=en_US.UTF-8 omp -p --mode json --model "macmini/$m" --offline --no-extensions --no-skills --no-rules --no-lsp --no-title --no-session --tools read,grep,glob,edit,write "$(cat $out/task.txt)" > $out/$2.jsonl 2> $out/$2.err
fi
e=$(python3 -c 'import time;print(time.time())')
echo "rc=$? wall_s=$(python3 -c "print(round($e-$s,1))")"
diff -ru /tmp/bm-scout $d | grep -E '^(\+\+\+|---|Only)' | head
