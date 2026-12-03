const studyCharges = {
 "p1": {"label": "Commit message", "usd": {"haiku": 0.0036792, "sonnet": 0.074004, "opus": 0.146988}, "estimated": true},
 "p2": {"label": "First lookup in the long log", "usd": {"haiku": 0.127678, "sonnet": 0.519242, "opus": 1.055044}, "estimated": true},
 "p6": {"label": "Follow-up on the same log", "usd": {"haiku": 0.0124994, "sonnet": 0.0277908, "opus": 0.94384}, "estimated": true},
 "p3": {"label": "Ring-buffer implementation", "usd": {"haiku": 0.0006808, "sonnet": 0.020696, "opus": 0.034152}, "estimated": true},
 "p7": {"label": "Color helper implementation", "usd": {"haiku": 0.0013136, "opus": 0.040144, "sonnet": 0.026422}, "estimated": true},
 "p5": {"label": "Nine lines of dialogue", "usd": {"haiku": 0.0001079, "sonnet": 0.012868, "opus": 0.017996}, "estimated": true},
 "p4_ui_dropdown": {"label": "Dropdown screenshot", "usd": {"haiku": 0.0004552, "sonnet": 0.014414, "opus": 0.013628}, "estimated": true},
 "p4_gore_clash": {"label": "Combat screenshot", "usd": {"haiku": 0.000435, "sonnet": 0.01315, "opus": 0.0175}, "estimated": true},
 "p4_deployment_preview_own": {"label": "Deployment screenshot", "usd": {"haiku": 0.00053, "sonnet": 0.0117, "opus": 0.01642}, "estimated": true},
 "ip4_armor_shield": {"label": "Armor sheet", "usd": {"haiku": 0.0017632, "sonnet": 0.047064, "opus": 0.081528}, "estimated": true},
 "ip4_arrow": {"label": "Arrow sheet", "usd": {"haiku": 0.0012437, "sonnet": 0.023674, "opus": 0.029928}, "estimated": true},
 "ip4_weapon_sword": {"label": "Sword sheet", "usd": {"haiku": 0.0016282, "opus": 0.035408, "sonnet": 0.033424}, "estimated": true},
 "L1": {"label": "Full editing session", "usd": {"sonnet": 0.0551, "opus": 0.1244}},
 "L2": {"label": "Full editing session", "usd": {"sonnet": 1.0223, "opus": 3.2988}},
 "L3": {"label": "Full editing session", "usd": {"sonnet": 0.178, "opus": 0.4474}},
 "L4": {"label": "Full editing session", "usd": {"sonnet": 0.3464, "opus": 1.171}},
 "worker": {"label": "Two-file edit", "usd": {"haiku": 0.004013855, "sonnet": 0.058359}},
 "workerDefault": {"label": "Alternate thinking setting", "usd": {"sonnet": 0.0402985}},
 "scout": {"label": "Read-only trace", "usd": {"haiku": 0.002089395}},
 "parallel": {"label": "90 requests across 15 batches", "usd": {"haiku": 0.023508}, "estimated": true},
 "icons": {"label": "Four icon candidates", "usd": {"gptimg": 0.0196}, "estimated": true},
 "timing": {"label": "One timing rerun", "usd": {"gptimg": 0.0049}, "estimated": true},
 "editIcons": {"label": "Two text-only variants", "usd": {"gptimg": 0.0098}, "estimated": true},
 "looks": {"label": "Five candidate looks", "usd": {"gptimg": 0.025}, "estimated": true},
 "variants": {"label": "Six variants of the selected look", "usd": {"gptimg": 0.03}, "estimated": true},
 "concepts": {"label": "Five concept images", "usd": {"gptimg": 0.025}, "estimated": true},
 "browser3dBuild": {"label": "Build and refinement turns", "usd": {"opus": 3.6753642}},
 "vrmBuild": {"label": "Build and refinement turns", "usd": {"opus": 2.6205578}},
 "browserReview": {"label": "In-run screenshot review", "usd": {"opus": 0.096866}, "estimated": true},
 "browserFinal": {"label": "Final screenshot review", "usd": {"opus": 0.106066}, "estimated": true},
 "vrmReview": {"label": "Screenshot review", "usd": {"opus": 0.1143886}}
};

const jobParts = {
 "p3-ring": ["p3"],
 "p7-color": ["p7"],
 "omp-edit": ["worker", "workerDefault"],
 "e4-rename": ["L1"],
 "e4-perf": ["L2"],
 "e4-helpers": ["L3"],
 "e4-lockstep": ["L4"],
 "p1-commit": ["p1"],
 "scout": ["scout"],
 "p6-cached": ["p2", "p6"],
 "parallel": ["parallel"],
 "p2-recall": ["p2"],
 "planning": ["L4"],
 "p5-barks": ["p5"],
 "e2-review": ["p4_ui_dropdown", "p4_gore_clash", "p4_deployment_preview_own"],
 "ip1-rerender": ["looks"],
 "ip2-variants": ["looks", "variants"],
 "ui-review": ["p4_ui_dropdown"],
 "ip4-icons": ["ip4_armor_shield", "ip4_arrow", "ip4_weapon_sword"],
 "i1-icon": ["icons", "timing"],
 "i2-edit": ["editIcons"],
 "ip3-concept": ["concepts"],
 "browser3d": ["browser3dBuild", "browserReview", "browserFinal"],
 "vrm": ["vrmBuild", "vrmReview"],
 "e2-consensus": ["p4_ui_dropdown", "p4_gore_clash", "p4_deployment_preview_own"]
};

const costNotes = {
 "p6-cached": "Includes the first lookup and its follow-up. The calculator prices one follow-up.",
 "planning": "Planning was part of the lockstep job. The amount covers the whole parent job.",
 "e2-consensus": "The Opus comparison reuses the three-screen review.",
 "ui-review": "This screenshot also appears in the three-screen review.",
 "ip2-variants": "Includes the five original looks and six follow-up variants.",
 "i1-icon": "Four candidates plus one timing rerun. The calculator prices one image.",
 "i2-edit": "The cloud run generated two variants directly from text.",
 "browser3d": "The log gives no separate price for five context compactions."
};

const projectStages = {
 "browser3d": {"q36": 2, "cnx": 4, "opus": 1},
 "vrm": {"cnx": 6, "q36": 12, "opus": 1}
};
