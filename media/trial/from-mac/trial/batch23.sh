#!/bin/zsh
cd ~/trial
export PATH=$HOME/.local/bin:/opt/homebrew/bin:$PATH
for i in 1 2 3 4 5 6; do hf download mlx-community/gemma-4-31B-it-assistant-bf16 > dl/g4a.log 2>&1 && break; sleep 15; done
DA=$(ls -d ~/.cache/huggingface/hub/models--mlx-community--gemma-4-31B-it-assistant-bf16/snapshots/*)
echo "== g4 assistant $(date +%H:%M:%S) $(ls $DA | tr '\n' ' ')"
while ! grep -q BATCH22_DONE out/batch22.log 2>/dev/null; do sleep 10; done
while [ -e ~/trial/hold13 ] || [ -e ~/trial/holdrole ]; do sleep 10; done; touch ~/trial/hold13
r(){ echo "=== $1 $(date +%H:%M:%S)"; ./run.sh "$@"; }
TB="--enable-thinking --thinking-start-token <|channel> --thinking-end-token <channel|> --thinking-budget 1500 --max-tokens 2300 --temperature 0.2"
for i in ui_dropdown gore_clash deployment_preview_own; do
  r g4mtp_p4_$i gemma-4-31b-it-4bit - p4.txt ${=TB} --image ~/trial/$i.png --draft-model $DA --draft-kind mtp
  tr '\r' '\n' < out/g4mtp_p4_$i.txt | grep -iE "speculative|accepted" | tail -1 | cut -c1-200
done
r g4mtp_p3 gemma-4-31b-it-4bit - p3.txt --max-tokens 1500 --temperature 0.0 --draft-model $DA --draft-kind mtp
python3 codecheck.py out/g4mtp_p3.txt p3 chk/g4mtp_p3 | tail -2
tr '\r' '\n' < out/g4mtp_p3.txt | grep -iE "speculative|accepted" | tail -1 | cut -c1-200
r g4base_p3 gemma-4-31b-it-4bit - p3.txt --max-tokens 1500 --temperature 0.0
rm -f ~/trial/hold13
echo BATCH23_DONE
