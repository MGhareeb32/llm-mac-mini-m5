const cloudPrices = {
 "p3-ring": {
  "haiku": 0.0006808,
  "sonnet": 0.020696,
  "opus": 0.034152
 },
 "p7-color": {
  "haiku": 0.0013136,
  "sonnet": 0.026422,
  "opus": 0.040144
 },
 "omp-edit": {
  "sonnet": 0.058359,
  "haiku": 0.004013855
 },
 "e4-rename": {
  "sonnet": 0.0551,
  "opus": 0.1244
 },
 "e4-perf": {
  "sonnet": 1.0223,
  "opus": 3.2988
 },
 "e4-helpers": {
  "sonnet": 0.178,
  "opus": 0.4474
 },
 "e4-lockstep": {
  "sonnet": 0.3464
 },
 "p1-commit": {
  "haiku": 0.0036792,
  "sonnet": 0.074004,
  "opus": 0.146988
 },
 "scout": {
  "haiku": 0.002089395
 },
 "p6-cached": {
  "haiku": 0.0124994,
  "sonnet": 0.0277908,
  "opus": 0.94384
 },
 "p2-recall": {
  "haiku": 0.127678,
  "sonnet": 0.519242,
  "opus": 1.055044
 },
 "p5-barks": {
  "sonnet": 0.012868,
  "opus": 0.017996
 },
 "e2-review": {
  "sonnet": 0.039264,
  "opus": 0.047548
 },
 "ui-review": {
  "haiku": 0.0004552,
  "sonnet": 0.014414,
  "opus": 0.013628
 },
 "ip4-icons": {
  "sonnet": 0.104162,
  "opus": 0.146864
 },
 "i1-icon": {
  "gptimg": 0.0049
 }
};
const movableTasks = ["p3-ring", "p7-color", "omp-edit", "e4-rename", "e4-helpers", "p1-commit", "scout", "p6-cached", "p2-recall", "p5-barks", "ui-review", "ip4-icons", "i1-icon"];
const setupProfiles = {
 "q36": {
  "use": "Commit messages and one-file edits",
  "task": "p1-commit",
  "facts": {
   "Disk · GB": "19.95",
   "Peak RAM · GB": "22.91",
   "Decode · tok/s": "83.8",
   "Prefill · tok/s": "2113",
   "Load · s": "3.1"
  },
  "steps": [
   {
    "label": "Install and download",
    "code": "brew install uv\nuv tool install huggingface_hub\nexport PATH=\"$HOME/.local/bin:$PATH\"\nbrew tap jundot/omlx https://github.com/jundot/omlx\nbrew install jundot/omlx/omlx\nhf download mlx-community/Qwen3.6-35B-A3B-4bit --local-dir ~/models/Qwen3.6-35B-A3B-4bit",
    "note": ""
   },
   {
    "label": "Start the local server",
    "code": "omlx serve --model-dir ~/models --host 127.0.0.1 --port 8000 --paged-ssd-cache-dir ~/.omlx/cache --max-concurrent-requests 8",
    "note": "Keep this Terminal window open. Use a second window for the next step."
   },
   {
    "label": "Send a prompt",
    "code": "curl -fsS http://127.0.0.1:8000/v1/chat/completions \\\n  -H 'Content-Type: application/json' \\\n  -d '{\"model\": \"Qwen3.6-35B-A3B-4bit\", \"messages\": [{\"role\": \"user\", \"content\": \"Write a one-line commit message for adding stereo audio output.\"}], \"max_tokens\": 400, \"temperature\": 0.7, \"chat_template_kwargs\": {\"enable_thinking\": false}}'",
    "note": ""
   },
   {
    "label": "Connect OMP",
    "code": "providers:\n  macmini:\n    baseUrl: http://127.0.0.1:8000/v1\n    api: openai-completions\n    apiKey: local\n    models:\n      - id: Qwen3.6-35B-A3B-4bit\n        name: Qwen3.6-35B-A3B 4-bit\n        reasoning: false\n        input: [text]\n        contextWindow: 131072\n        maxTokens: 8192\n        cost: {input: 0, output: 0, cacheRead: 0, cacheWrite: 0}\n        compat:\n          extraBody:\n            chat_template_kwargs: {enable_thinking: false}",
    "note": "Merge this provider and model into ~/.omp/agent/models.yml. In OMP, select macmini/Qwen3.6-35B-A3B-4bit."
   }
  ]
 },
 "cnx": {
  "use": "Four-file renames",
  "task": "e4-rename",
  "facts": {
   "Disk · GB": "43.85",
   "Peak RAM · GB": "45.0–47.6",
   "Decode · tok/s": "72–79",
   "Prefill · tok/s": "1,372–1,399",
   "Load · s": "5.7"
  },
  "steps": [
   {
    "label": "Install and download",
    "code": "brew install uv\nuv tool install huggingface_hub\nexport PATH=\"$HOME/.local/bin:$PATH\"\nbrew tap jundot/omlx https://github.com/jundot/omlx\nbrew install jundot/omlx/omlx\nhf download mlx-community/Qwen3-Coder-Next-4bit --local-dir ~/models/Qwen3-Coder-Next-4bit",
    "note": ""
   },
   {
    "label": "Start the local server",
    "code": "omlx serve --model-dir ~/models --host 127.0.0.1 --port 8000 --paged-ssd-cache-dir ~/.omlx/cache --max-concurrent-requests 8",
    "note": "Keep this Terminal window open. Use a second window for the next step."
   },
   {
    "label": "Send a prompt",
    "code": "curl -fsS http://127.0.0.1:8000/v1/chat/completions \\\n  -H 'Content-Type: application/json' \\\n  -d '{\"model\": \"Qwen3-Coder-Next-4bit\", \"messages\": [{\"role\": \"user\", \"content\": \"Plan a consistent rename of a C setting across its declaration and uses.\"}], \"max_tokens\": 1500}'",
    "note": ""
   },
   {
    "label": "Connect OMP",
    "code": "providers:\n  macmini:\n    baseUrl: http://127.0.0.1:8000/v1\n    api: openai-completions\n    apiKey: local\n    models:\n      - id: Qwen3-Coder-Next-4bit\n        name: Qwen3-Coder-Next 4-bit\n        reasoning: false\n        input: [text]\n        contextWindow: 131072\n        maxTokens: 8192\n        cost: {input: 0, output: 0, cacheRead: 0, cacheWrite: 0}",
    "note": "Merge this provider and model into ~/.omp/agent/models.yml. In OMP, select macmini/Qwen3-Coder-Next-4bit. Set edit.mode to replace in OMP and verify the rename with the build."
   }
  ]
 },
 "ink": {
  "use": "Short writing and read-only scouting",
  "task": "p5-barks",
  "facts": {
   "Disk · GB": "16.8",
   "Peak RAM · GB": "16.78",
   "Decode · tok/s": "43.4–66",
   "Prefill · tok/s": "1312"
  },
  "steps": [
   {
    "label": "Install and download",
    "code": "brew install uv\nuv tool install huggingface_hub\nexport PATH=\"$HOME/.local/bin:$PATH\"\nbrew tap jundot/omlx https://github.com/jundot/omlx\nbrew install jundot/omlx/omlx\nhf download mlx-community/Inkling-2-Mini-oQ4e-mtp --local-dir ~/models/Inkling-2-Mini-oQ4e-mtp",
    "note": ""
   },
   {
    "label": "Start the local server",
    "code": "omlx serve --model-dir ~/models --host 127.0.0.1 --port 8000 --paged-ssd-cache-dir ~/.omlx/cache --max-concurrent-requests 8",
    "note": "Keep this Terminal window open. Use a second window for the next step."
   },
   {
    "label": "Send a prompt",
    "code": "curl -fsS http://127.0.0.1:8000/v1/chat/completions \\\n  -H 'Content-Type: application/json' \\\n  -d '{\"model\": \"Inkling-2-Mini-oQ4e-mtp\", \"messages\": [{\"role\": \"user\", \"content\": \"Write nine short calls for a bronze-age game, eight words or fewer each.\"}], \"max_tokens\": 3000, \"temperature\": 0.7, \"reasoning_effort\": \"none\"}'",
    "note": ""
   },
   {
    "label": "Connect OMP",
    "code": "providers:\n  macmini:\n    baseUrl: http://127.0.0.1:8000/v1\n    api: openai-completions\n    apiKey: local\n    models:\n      - id: Inkling-2-Mini-oQ4e-mtp\n        name: Inkling-2-Mini\n        reasoning: false\n        input: [text]\n        contextWindow: 131072\n        maxTokens: 8192\n        cost: {input: 0, output: 0, cacheRead: 0, cacheWrite: 0}",
    "note": "Merge this provider and model into ~/.omp/agent/models.yml. In OMP, select macmini/Inkling-2-Mini-oQ4e-mtp."
   }
  ]
 },
 "g31-mtp": {
  "use": "Screenshot review with a draft model",
  "task": "e2-review",
  "facts": {
   "Peak RAM · GB": "21.55–21.85",
   "Decode · tok/s": "28–38.2",
   "Prefill · tok/s": "255–370"
  },
  "steps": [
   {
    "label": "Install and download",
    "code": "brew install uv\nuv tool install huggingface_hub\nexport PATH=\"$HOME/.local/bin:$PATH\"\nuv tool install git+https://github.com/Blaizzy/mlx-vlm\nhf download mlx-community/gemma-4-31b-it-4bit --local-dir ~/models/gemma-4-31b-it-4bit\nhf download mlx-community/gemma-4-31B-it-assistant-bf16 --local-dir ~/models/gemma-4-31B-it-assistant-bf16",
    "note": ""
   },
   {
    "label": "Review a screenshot",
    "code": "for sample in 1 2 3; do\n  mlx_vlm.generate --model ~/models/gemma-4-31b-it-4bit \\\n    --draft-model ~/models/gemma-4-31B-it-assistant-bf16 --draft-kind mtp \\\n    --image screenshot.png --prompt \"List up to five visible UI problems.\" \\\n    --enable-thinking --thinking-start-token \"<|channel>\" --thinking-end-token \"<channel|>\" \\\n    --thinking-budget 1500 --max-tokens 2300 --temperature 0.7\ndone",
    "note": "Supply screenshot.png. Keep findings that appear in at least two of the three responses."
   }
  ]
 },
 "klein": {
  "use": "Icons and image edits",
  "task": "i1-icon",
  "facts": {
   "Disk · GB": "4.6",
   "Peak RAM · GB": "3.64–5.97"
  },
  "steps": [
   {
    "label": "Install mflux",
    "code": "brew install uv\nexport PATH=\"$HOME/.local/bin:$PATH\"\nuv tool install mflux",
    "note": ""
   },
   {
    "label": "Generate an icon",
    "code": "mflux-generate-flux2 --model mlx-community/FLUX.2-Klein-4B-4bit \\\n  --base-model flux2-klein-4b --steps 4 --width 1024 --height 1024 --seed 1 \\\n  --prompt \"Round bronze shield icon on a plain light background\" --output shield.png",
    "note": "The first run downloads the weights."
   },
   {
    "label": "Edit the icon",
    "code": "mflux-generate-flux2-edit --model mlx-community/FLUX.2-Klein-4B-4bit \\\n  --base-model flux2-klein-4b --steps 4 --width 1024 --height 1024 --seed 1 \\\n  --image-paths shield.png --prompt \"Weather the shield and keep its shape\" --output edited.png",
    "note": ""
   }
  ]
 },
 "zimg": {
  "use": "Concept art and style variants",
  "task": "ip2-variants",
  "facts": {
   "Disk · GB": "5.9",
   "Peak RAM · GB": "6.73"
  },
  "steps": [
   {
    "label": "Install mflux",
    "code": "brew install uv\nexport PATH=\"$HOME/.local/bin:$PATH\"\nuv tool install mflux",
    "note": ""
   },
   {
    "label": "Generate a concept image",
    "code": "mflux-generate-z-image-turbo --model filipstrand/Z-Image-Turbo-mflux-4bit \\\n  --base-model z-image-turbo --steps 9 --width 1024 --height 1024 --seed 1 \\\n  --prompt \"A bronze-age settlement on a cold foggy morning\" --output concept.png",
    "note": "Use one lighting prompt per variant."
   }
  ]
 },
 "rembg": {
  "use": "Transparent cutouts",
  "task": "ip5-cutout",
  "facts": {},
  "steps": [
   {
    "label": "Install the CPU runtime",
    "code": "brew install uv\nexport PATH=\"$HOME/.local/bin:$PATH\"\nuv tool install --python 3.12 \"rembg[cpu,cli]\"",
    "note": ""
   },
   {
    "label": "Remove the background",
    "code": "rembg i -m birefnet-general-lite input.png cutout.png",
    "note": "Supply input.png. The first run downloads the segmentation model."
   }
  ]
 },
 "sa3": {
  "use": "Short sound effects",
  "task": "sfx",
  "facts": {
   "Disk · GB": "3.4"
  },
  "steps": [
   {
    "label": "Install mlx-audio",
    "code": "brew install uv\nexport PATH=\"$HOME/.local/bin:$PATH\"\nuv tool install mlx-audio",
    "note": ""
   },
   {
    "label": "Render a sound",
    "code": "mlx_audio.music.generate --model mlx-community/stable-audio-3-small-sfx \\\n  --caption \"A single wooden tap in a quiet room\" --duration 3 --seed 1 --output sound.wav",
    "note": ""
   }
  ]
 },
 "ltx": {
  "use": "Text to video with audio",
  "task": "video-ltx",
  "facts": {
   "Peak RAM · GB": "25.08"
  },
  "steps": [
   {
    "label": "Install the video runtime",
    "code": "brew install uv\nexport PATH=\"$HOME/.local/bin:$PATH\"\nmkdir -p ~/local-ai\ngit clone --depth 1 https://github.com/dgrauet/ltx-2-mlx.git ~/local-ai/ltx\ncd ~/local-ai/ltx && uv sync",
    "note": ""
   },
   {
    "label": "Render a five-second clip",
    "code": "cd ~/local-ai/ltx\n.venv/bin/ltx-2-mlx generate --distilled --model dgrauet/ltx-2.3-mlx-q4 \\\n  -p \"A figure walks slowly across a dusty field, side view\" \\\n  -W 704 -H 448 -f 121 --frame-rate 24 --seed 1 -o clip.mp4",
    "note": "Unload the text models first. The video weights and text encoder download on first use."
   }
  ]
 },
 "hy3d": {
  "use": "Cutout to a 3D mesh",
  "task": "mesh-fig",
  "facts": {
   "Peak RAM · GB": "5.1"
  },
  "steps": [
   {
    "label": "Install the shape pipeline",
    "code": "brew install uv\nexport PATH=\"$HOME/.local/bin:$PATH\"\nmkdir -p ~/local-ai\ngit clone --depth 1 https://github.com/Tencent-Hunyuan/Hunyuan3D-2.git ~/local-ai/hy2\ncd ~/local-ai/hy2 && uv venv --python 3.12\nuv pip install torch torchvision \"diffusers==0.32.2\" \"transformers==4.48.3\" \"huggingface_hub<0.30\" accelerate einops omegaconf trimesh scikit-image opencv-python-headless pymeshlab pygltflib",
    "note": ""
   },
   {
    "label": "Generate the mesh",
    "code": "cd ~/local-ai/hy2\n.venv/bin/python - <<'PYTHON'\nimport torch\nfrom PIL import Image\nfrom hy3dgen.shapegen import Hunyuan3DDiTFlowMatchingPipeline, FloaterRemover, DegenerateFaceRemover\n\npipe = Hunyuan3DDiTFlowMatchingPipeline.from_pretrained(\n    \"tencent/Hunyuan3D-2mini\", subfolder=\"hunyuan3d-dit-v2-mini\",\n    use_safetensors=True, device=\"mps\", dtype=torch.float16)\nmesh = pipe(image=Image.open(\"cutout.png\").convert(\"RGBA\"),\n    num_inference_steps=30, octree_resolution=256, num_chunks=8000,\n    generator=torch.manual_seed(1), output_type=\"trimesh\")[0]\nmesh = DegenerateFaceRemover()(FloaterRemover()(mesh))\nmesh.export(\"shape.glb\")\nPYTHON",
    "note": "Put a transparent cutout named cutout.png in ~/local-ai/hy2."
   }
  ]
 },
 "wan": {
  "use": "Animate a still image",
  "task": "video-wan",
  "facts": {
   "Disk · GB": "18.2",
   "Peak RAM · GB": "20.09–20.89"
  },
  "steps": [
   {
    "label": "Install and download",
    "code": "brew install uv\nuv tool install huggingface_hub\nexport PATH=\"$HOME/.local/bin:$PATH\"\nuv tool install \"mlx-gen==0.40.4\"\nhf download AbstractFramework/wan2.2-ti2v-5b-diffusers-8bit --local-dir ~/models/wan-ti2v-5b",
    "note": ""
   },
   {
    "label": "Animate the first frame",
    "code": "mflux-generate-wan --model ~/models/wan-ti2v-5b --image-path frame.png \\\n  --prompt \"Slow camera movement across the scene\" --negative-prompt \"\" \\\n  --width 704 --height 448 --frames 49 --steps 20 --guidance 5 --fps 24 --seed 1 --low-ram --output clip.mp4",
    "note": "Supply frame.png and unload other GPU models. The study produced a two-second silent clip."
   }
  ]
 },
 "haiku": {
  "use": "Commit messages and quick lookups",
  "task": "p1-commit",
  "facts": {
   "Decode · tok/s": "185"
  },
  "steps": [
   {
    "label": "Install and connect OMP",
    "code": "brew install oven-sh/bun/bun\nbun install -g @oh-my-pi/pi-coding-agent\nomp",
    "note": "In OMP, run /login and select your Claude provider. If OMP is already connected, go straight to the model command."
   },
   {
    "label": "Select the cloud model",
    "code": "omp --model claude-haiku-5-5",
    "note": "From your project directory, run this command in Terminal."
   }
  ]
 },
 "sonnet": {
  "use": "Repo-wide code edits",
  "task": "e4-rename",
  "facts": {
   "Decode · tok/s": "115"
  },
  "steps": [
   {
    "label": "Install and connect OMP",
    "code": "brew install oven-sh/bun/bun\nbun install -g @oh-my-pi/pi-coding-agent\nomp",
    "note": "In OMP, run /login and select your Claude provider. If OMP is already connected, go straight to the model command."
   },
   {
    "label": "Select the cloud model",
    "code": "omp --model claude-sonnet-5-5",
    "note": "From your project directory, run this command in Terminal."
   }
  ]
 },
 "opus": {
  "use": "Planning and project coordination",
  "task": "planning",
  "facts": {
   "Decode · tok/s": "90"
  },
  "steps": [
   {
    "label": "Install and connect OMP",
    "code": "brew install oven-sh/bun/bun\nbun install -g @oh-my-pi/pi-coding-agent\nomp",
    "note": "In OMP, run /login and select your Claude provider. If OMP is already connected, go straight to the model command."
   },
   {
    "label": "Select the cloud model",
    "code": "omp --model claude-opus-5-5",
    "note": "From your project directory, run this command in Terminal."
   }
  ]
 }
};
