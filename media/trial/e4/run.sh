#!/bin/zsh
# usage: run.sh <task L1..L4> <model key: q36|cnx|sonnet|opus> <turns: 1|2>   (prompts in e4/<task>/prompt_<n>.txt)
T=/Users/me/llm-mac-mini-m5/trial
task=$1; key=$2; turns=${3:-1}
out=$T/e4/$task/$key; mkdir -p $out
d=/tmp/bm-e4-$task-$key; sess=/tmp/bm-e4-sess-$task-$key
rm -rf $d $sess; cp -R $T/outbox/e4/stage/$task $d; mkdir -p $sess
cp $T/e4/$task/prompt_*.txt $out/ 2>/dev/null
NOTE="Harness note: you have no shell tool, so you cannot build or run anything; edit files directly with read/grep/glob/edit/write. Do not create tmp/ checkpoint files."
case $key in
  q36) m=macmini/Qwen3.6-35B-A3B-4bit; local=1; to=900;;
  cnx) m=macmini/Qwen3-Coder-Next-4bit; local=1; to=900;;
  sonnet) m=claude-sonnet-5-5; local=0; to=1500;;
  opus) m=claude-opus-5-5; local=0; to=1500;;
esac
cd $d
s=$(python3 -c 'import time;print(time.time())')
: > $out/transcript.jsonl
for n in $(seq 1 $turns); do
  p="$(cat $out/prompt_$n.txt)"
  cont=(); [ $n -gt 1 ] && cont=(--continue)
  if [ $local = 1 ]; then
    timeout $to sandbox-exec -f /tmp/bm-e4.sb env -i HOME=/tmp/bm-home PATH="$PATH" TERM=xterm LANG=en_US.UTF-8 omp -p --mode json --model $m --offline --no-extensions --no-skills --no-rules --no-lsp --no-title --session-dir $sess $cont --append-system-prompt "$NOTE" --tools read,grep,glob,edit,write "$p" >> $out/transcript.jsonl 2>> $out/stderr.txt
  else
    timeout $to omp -p --mode json --model $m --thinking high --offline --no-extensions --no-skills --no-rules --no-lsp --no-title --session-dir $sess $cont --append-system-prompt "$NOTE" --tools read,grep,glob,edit,write "$p" >> $out/transcript.jsonl 2>> $out/stderr.txt
  fi
  echo "turn $n rc=$?" >> $out/stderr.txt
done
e=$(python3 -c 'import time;print(time.time())')
echo "wall_s=$(python3 -c "print(round($e-$s,1))")" | tee $out/wall.txt
