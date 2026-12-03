#!/bin/zsh
cd ~/trial
export PATH=$HOME/.local/bin:/opt/homebrew/bin:$PATH
mkdir -p img
I1="Flat game icon of a bronze-age round shield with a sun emblem, centered, thick dark outline, three-tone shading, plain light gray background, no text, no border"
I2="Same shield, same style and lighting, but cracked and battle-worn with an arrow stuck in it"
H=~/.cache/huggingface/hub
ready(){ [ -d $H/models--$1/snapshots ] && [ -z "$(find $H/models--$1/blobs -name '*.incomplete' 2>/dev/null)" ] && ! pgrep -f "hf download $2" >/dev/null; }
t(){ local id=$1; shift; echo "=== $id $(date +%H:%M:%S)"; local s=$(date +%s); HF_HUB_OFFLINE=1 "$@" > out/$id.txt 2>&1; local rc=$?; echo "rc=$rc wall_s=$(( $(date +%s) - s ))"; tr '\r' '\n' < out/$id.txt | grep -E 'it/s|s/it' | tail -2; ls -la img | grep $id | wc -l; }
while ! grep -q BATCH2_DONE out/batch2.log; do sleep 5; done
t fk_i1 mflux-generate-flux2 --model mlx-community/FLUX.2-Klein-4B-4bit --base-model flux2-klein-4b --steps 4 --width 1024 --height 1024 --seed 1 2 3 4 --prompt "$I1" --output "img/fk_i1_{seed}.png"
t fk_i1_warm1 mflux-generate-flux2 --model mlx-community/FLUX.2-Klein-4B-4bit --base-model flux2-klein-4b --steps 4 --width 1024 --height 1024 --seed 5 --prompt "$I1" --output "img/fk_i1_warm1_{seed}.png"
t fk_i2 mflux-generate-flux2-edit --model mlx-community/FLUX.2-Klein-4B-4bit --base-model flux2-klein-4b --steps 4 --width 1024 --height 1024 --seed 1 --image-paths img/fk_i1_1.png --prompt "$I2" --output "img/fk_i2_{seed}.png"
while ! ready filipstrand--Z-Image-Turbo-mflux-4bit filipstrand/Z-Image; do sleep 10; done
t zi_i1 mflux-generate-z-image-turbo --model filipstrand/Z-Image-Turbo-mflux-4bit --base-model z-image-turbo --steps 9 --width 1024 --height 1024 --seed 1 2 3 4 --prompt "$I1" --output "img/zi_i1_{seed}.png"
echo BATCH3_DONE
