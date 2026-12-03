#!/bin/zsh
cd ~/trial
export PATH=$HOME/.local/bin:/opt/homebrew/bin:$PATH
pkill -f batch3.sh
I2="Same shield, same style and lighting, but cracked and battle-worn with an arrow stuck in it"
s=$(date +%s); echo "=== fk_i2 $(date +%H:%M:%S)"
HF_HUB_OFFLINE=1 mflux-generate-flux2-edit --model mlx-community/FLUX.2-Klein-4B-4bit --base-model flux2-klein-4b --steps 4 --width 1024 --height 1024 --seed 1 --image-paths img/fk_i1_1_seed_1.png --prompt "$I2" --output "img/fk_i2.png" > out/fk_i2.txt 2>&1
echo "rc=$? wall_s=$(( $(date +%s) - s ))"; tr '\r' '\n' < out/fk_i2.txt | grep -E 'it/s|s/it' | tail -1
echo "=== omlx start $(date +%H:%M:%S)"
nohup omlx serve --model-dir ~/models --host 127.0.0.1 --port 8000 --paged-ssd-cache-dir ~/.omlx/cache --max-concurrent-requests 8 > out/omlx.log 2>&1 &
for i in $(seq 1 60); do curl -s 127.0.0.1:8000/v1/models > out/omlx_models.json 2>/dev/null && break; sleep 2; done
cat out/omlx_models.json | head -c 600; echo
M=Inkling-2-Mini-oQ4e-mtp
o(){ echo "=== $1 $(date +%H:%M:%S)"; python3 oa.py --model $M --id "$@"; }
o ink_p3 --prompt p3.txt --max-tokens 1500
o ink_p3w --prompt p3.txt --max-tokens 1500
o ink_p7 --prompt p7.txt --max-tokens 3000
for i in ui_dropdown gore_clash deployment_preview_own; do o ink_p4_$i --prompt p4.txt --image ~/trial/$i.png --max-tokens 800; done
o ink_p5 --prompt p5.txt --max-tokens 400 --temperature 0.7
o ink_p1 --pre diff_body.txt --prompt p1.txt --max-tokens 400 --temperature 0.7
o ink_p2 --pre long.txt --prompt p2.txt --max-tokens 1500
o ink_p6 --pre long.txt --prompt p6.txt --max-tokens 400
echo BATCH4_DONE
