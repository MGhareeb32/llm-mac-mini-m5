#!/bin/zsh
cd ~/trial
export PATH=$HOME/.local/bin:/opt/homebrew/bin:$PATH
mkdir -p img snd
I1="Flat game icon of a bronze-age round shield with a sun emblem, centered, thick dark outline, three-tone shading, plain light gray background, no text, no border"
t(){ local id=$1; shift; echo "=== $id $(date +%H:%M:%S)"; local s=$(date +%s); HF_HUB_OFFLINE=1 "$@" > out/$id.txt 2>&1; local rc=$?; echo "rc=$rc wall_s=$(( $(date +%s) - s ))"; tr '\r' '\n' < out/$id.txt | grep -E 'it/s|s/it' | tail -1; }
while ! grep -q BATCH4C_DONE out/batch4c.log; do sleep 5; done
python3 oa.py --model Inkling-2-Mini-oQ4e-mtp --id ink_p6c --pre long.txt --prompt p6.txt --max-tokens 3000 --effort none > out/ink_p6c.log 2>&1; cat out/ink_p6c.log
t zi_i1 mflux-generate-z-image-turbo --model filipstrand/Z-Image-Turbo-mflux-4bit --base-model z-image-turbo --steps 9 --width 1024 --height 1024 --seed 1 2 3 4 --prompt "$I1" --output "img/zi_i1.png"
SFX=mlx-community/stable-audio-3-small-sfx
t sfx_clash mlx_audio.music.generate --model $SFX --caption "bronze sword striking a wooden shield, close, dry, single hit" --duration 3 --seed 1 --output snd/sfx_clash.wav --verbose
t sfx_clash_w mlx_audio.music.generate --model $SFX --caption "bronze sword striking a wooden shield, close, dry, single hit" --duration 3 --seed 2 --output snd/sfx_clash_2.wav --verbose
t sfx_volley mlx_audio.music.generate --model $SFX --caption "volley of arrows whooshing overhead then thudding into earth" --duration 4 --seed 1 --output snd/sfx_volley.wav --verbose
t sfx_cry mlx_audio.music.generate --model $SFX --caption "distant crowd of ancient soldiers shouting a war cry, open field" --duration 4 --seed 1 --output snd/sfx_cry.wav --verbose
Q=Qwen3.6-35B-A3B-4bit
o(){ echo "=== $1 $(date +%H:%M:%S)"; python3 oa.py --model $Q --id "$@"; }
o om_q36_p6a --pre long.txt --prompt p6.txt --max-tokens 400
o om_q36_p6b --pre long.txt --prompt p6.txt --max-tokens 400
o om_q36_p1 --pre diff_body.txt --prompt p1.txt --max-tokens 600 --temperature 0.7
for n in 1 2 4 8; do echo "=== par n=$n $(date +%H:%M:%S)"; python3 par.py --model $Q --n $n --ctx-bytes 20000 --max-tokens 256 --tag ctx20k_n$n; done
echo "=== par short n=8 $(date +%H:%M:%S)"; python3 par.py --model $Q --n 8 --ctx-bytes 0 --max-tokens 256 --tag short_n8
echo BATCH5_DONE
