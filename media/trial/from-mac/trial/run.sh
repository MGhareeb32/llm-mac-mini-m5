#!/bin/zsh
id=$1; model=$2; pre=$3; instr=$4; shift 4
mkdir -p ~/trial/out
if [ "$pre" = "-" ]; then P="$(cat ~/trial/prompts/$instr)"; else P="$(cat ~/trial/$pre)"$'\n'"$(cat ~/trial/prompts/$instr)"; fi
s=$(python3 -c 'import time;print(time.time())')
${=GEN:-mlx_vlm.generate} --model ~/models/$model --verbose --prompt "$P" "$@" > ~/trial/out/$id.txt 2>&1
rc=$?
e=$(python3 -c 'import time;print(time.time())')
w=$(python3 -c "print(round($e-$s,1))")
echo "rc=$rc wall_s=$w"
grep -E '^(Prompt: [0-9]+ tokens|Generation:|Peak memory)' ~/trial/out/$id.txt
