import { useState } from "react";

const sections = [
  { id: "overview", label: "📋 Overview" },
  { id: "folder", label: "📁 Folder Structure" },
  { id: "characters", label: "🧍 Characters" },
  { id: "maps", label: "🗺️ Level Maps" },
  { id: "code", label: "💻 Code Structure" },
  { id: "assets", label: "🎨 Art & Assets" },
  { id: "music", label: "🎵 Music & Sound" },
  { id: "ui", label: "🖥️ UI Design" },
  { id: "dialogue", label: "💬 Dialogue" },
  { id: "roadmap", label: "🚀 Roadmap" },
];

const CodeBlock = ({ code, lang = "" }) => (
  <pre style={{
    background: "#0a0a1a",
    border: "1px solid #1e3a5f",
    borderRadius: "8px",
    padding: "16px",
    overflowX: "auto",
    fontSize: "12px",
    lineHeight: "1.6",
    color: "#7dd3fc",
    margin: "12px 0"
  }}>
    <code>{code}</code>
  </pre>
);

const Card = ({ title, children, accent = "#3b82f6" }) => (
  <div style={{
    background: "linear-gradient(135deg, #0f0f23 0%, #1a1a35 100%)",
    border: `1px solid ${accent}40`,
    borderLeft: `3px solid ${accent}`,
    borderRadius: "10px",
    padding: "20px",
    marginBottom: "16px",
  }}>
    {title && <h3 style={{ color: accent, marginBottom: "12px", fontSize: "15px", fontFamily: "'Segoe UI', sans-serif" }}>{title}</h3>}
    {children}
  </div>
);

const Badge = ({ text, color = "#3b82f6" }) => (
  <span style={{
    background: `${color}20`,
    border: `1px solid ${color}`,
    color: color,
    padding: "2px 10px",
    borderRadius: "20px",
    fontSize: "11px",
    marginRight: "6px",
    marginBottom: "4px",
    display: "inline-block"
  }}>{text}</span>
);

const T = ({ children, size = "14px", color = "#cbd5e1", bold = false, mb = "6px" }) => (
  <p style={{ color, fontSize: size, fontWeight: bold ? "700" : "400", marginBottom: mb, lineHeight: "1.7" }}>{children}</p>
);

export default function GamePlan() {
  const [active, setActive] = useState("overview");

  const renderSection = () => {
    switch (active) {

      case "overview":
        return (
          <div>
            <div style={{
              background: "linear-gradient(135deg, #0a0a2e, #1a0a3e, #0a1a2e)",
              borderRadius: "16px",
              padding: "32px",
              textAlign: "center",
              marginBottom: "24px",
              border: "1px solid #3b82f640",
              position: "relative",
              overflow: "hidden"
            }}>
              <div style={{ fontSize: "48px", marginBottom: "8px" }}>🪞</div>
              <h1 style={{ color: "#e2e8f0", fontSize: "32px", fontFamily: "Georgia, serif", letterSpacing: "3px", marginBottom: "8px" }}>
                Beyond the Mirror
              </h1>
              <p style={{ color: "#7dd3fc", fontSize: "14px", letterSpacing: "2px" }}>A Shadow & Light Puzzle Adventure</p>
              <div style={{ marginTop: "16px" }}>
                <Badge text="Godot Engine 4" color="#478cbf" />
                <Badge text="2D Side-Scroller" color="#22c55e" />
                <Badge text="Puzzle Adventure" color="#a855f7" />
                <Badge text="Mobile + PC" color="#f59e0b" />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "16px" }}>
              {[
                { icon: "🕹️", label: "Genre", val: "Puzzle Adventure" },
                { icon: "📱", label: "Platform", val: "Mobile + PC" },
                { icon: "📚", label: "Chapters", val: "5 টি Chapter" },
                { icon: "⏱️", label: "Gameplay", val: "2–3 ঘণ্টা" },
                { icon: "🧩", label: "Puzzles", val: "30–40 টি Puzzle" },
                { icon: "🎮", label: "Engine", val: "Godot 4" },
              ].map(({ icon, label, val }) => (
                <div key={label} style={{
                  background: "#0f0f23",
                  border: "1px solid #1e3a5f",
                  borderRadius: "10px",
                  padding: "14px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px"
                }}>
                  <span style={{ fontSize: "22px" }}>{icon}</span>
                  <div>
                    <div style={{ color: "#64748b", fontSize: "10px" }}>{label}</div>
                    <div style={{ color: "#e2e8f0", fontSize: "13px", fontWeight: "600" }}>{val}</div>
                  </div>
                </div>
              ))}
            </div>

            <Card title="🌌 Game Concept" accent="#7c3aed">
              <T>Shadow ও Light — দুটি বিপরীত শক্তির মাঝে আটকা পড়া দুজন মানুষ। <strong style={{color:"#a78bfa"}}>Kaen</strong> হয়ে গেছে Shadow, <strong style={{color:"#fde68a"}}>Yuuna</strong> হয়ে গেছে Light। একে অপরকে সাহায্য করে তাদের খুঁজে বের করতে হবে <strong style={{color:"#7dd3fc"}}>Mirror of Arodis</strong> — যেটা তাদের আবার real world এ ফিরিয়ে আনতে পারবে।</T>
            </Card>

            <Card title="🎯 Core Mechanics" accent="#22c55e">
              {[
                ["⬛ Shadow Mechanics", "Kaen শুধু dark zone এ বাঁচতে পারে। আলোতে গেলে damage হয়।"],
                ["🌟 Light Mechanics", "Yuuna শুধু light zone এ বাঁচতে পারে। অন্ধকারে weak হয়।"],
                ["🔄 Character Switch", "যেকোনো সময় Kaen ↔ Yuuna switch করা যাবে।"],
                ["🧩 Dual Puzzle", "বেশিরভাগ puzzle দুজনের cooperation ছাড়া সমাধান হবে না।"],
              ].map(([t, d]) => (
                <div key={t} style={{ marginBottom: "10px" }}>
                  <T color="#86efac" bold>{t}</T>
                  <T color="#94a3b8">{d}</T>
                </div>
              ))}
            </Card>
          </div>
        );

      case "folder":
        return (
          <div>
            <Card title="📁 Godot Project Folder Structure" accent="#f59e0b">
              <T color="#94a3b8" size="12px">এই structure follow করলে project টা clean ও manageable থাকবে।</T>
              <CodeBlock code={`BeyondTheMirror/
│
├── 📁 scenes/
│   ├── 📁 player/
│   │   ├── kaen.tscn          # Kaen এর main scene
│   │   └── yuuna.tscn         # Yuuna এর main scene
│   │
│   ├── 📁 levels/
│   │   ├── chapter1_lost_shadow.tscn
│   │   ├── chapter2_girl_of_light.tscn
│   │   ├── chapter3_echoing_ruins.tscn
│   │   ├── chapter4_labyrinth.tscn
│   │   └── chapter5_mirror_arodis.tscn
│   │
│   ├── 📁 objects/
│   │   ├── mirror.tscn        # Mirror mechanism
│   │   ├── shadow_switch.tscn # Shadow trigger
│   │   ├── light_door.tscn    # Light-activated door
│   │   ├── shadow_beast.tscn  # Enemy
│   │   └── portal.tscn        # Final exit
│   │
│   ├── 📁 ui/
│   │   ├── main_menu.tscn
│   │   ├── pause_menu.tscn
│   │   ├── hud.tscn           # In-game UI
│   │   ├── dialogue_box.tscn
│   │   └── credits.tscn
│   │
│   └── 📁 cutscenes/
│       ├── intro.tscn
│       └── outro.tscn
│
├── 📁 scripts/
│   ├── 📁 player/
│   │   ├── kaen.gd            # Kaen movement + abilities
│   │   ├── yuuna.gd           # Yuuna movement + abilities
│   │   └── character_base.gd  # Shared base class
│   │
│   ├── 📁 systems/
│   │   ├── game_manager.gd    # Global game state
│   │   ├── light_system.gd    # Light/shadow zones
│   │   ├── puzzle_manager.gd  # Puzzle logic
│   │   ├── character_switcher.gd
│   │   └── save_system.gd     # Save/Load
│   │
│   ├── 📁 objects/
│   │   ├── mirror.gd
│   │   ├── shadow_switch.gd
│   │   ├── light_door.gd
│   │   └── shadow_beast.gd
│   │
│   └── 📁 ui/
│       ├── main_menu.gd
│       ├── hud.gd
│       └── dialogue_system.gd
│
├── 📁 assets/
│   ├── 📁 sprites/
│   │   ├── 📁 kaen/           # Kaen animations
│   │   ├── 📁 yuuna/          # Yuuna animations
│   │   ├── 📁 environments/   # Background tiles
│   │   ├── 📁 objects/        # Interactive objects
│   │   └── 📁 ui/             # UI elements
│   │
│   ├── 📁 music/
│   │   ├── theme_main.ogg
│   │   ├── ch1_dark_forest.ogg
│   │   ├── ch2_crystal_cave.ogg
│   │   ├── ch3_ruins.ogg
│   │   ├── ch4_labyrinth.ogg
│   │   ├── ch5_mirror.ogg
│   │   └── ending.ogg
│   │
│   ├── 📁 sounds/
│   │   ├── 📁 kaen/           # Shadow sounds
│   │   ├── 📁 yuuna/          # Light sounds
│   │   ├── 📁 ambient/        # Background ambience
│   │   └── 📁 ui/             # Button clicks etc
│   │
│   └── 📁 fonts/
│       ├── title_font.ttf
│       └── body_font.ttf
│
└── 📁 data/
    ├── dialogues.json         # সব dialogue data
    ├── puzzle_configs.json    # Puzzle settings
    └── chapter_data.json      # Chapter info`} />
            </Card>
          </div>
        );

      case "characters":
        return (
          <div>
            {/* Kaen */}
            <div style={{
              background: "linear-gradient(135deg, #0a0a1a, #1a0a2e)",
              border: "1px solid #3b82f640",
              borderRadius: "14px",
              padding: "24px",
              marginBottom: "16px"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "16px" }}>
                <div style={{
                  width: "64px", height: "64px",
                  background: "linear-gradient(135deg, #1e1b4b, #312e81)",
                  borderRadius: "50%",
                  border: "2px solid #3b82f6",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "28px",
                  boxShadow: "0 0 20px #3b82f660"
                }}>🌑</div>
                <div>
                  <h2 style={{ color: "#93c5fd", fontSize: "22px", fontFamily: "Georgia, serif" }}>Kaen</h2>
                  <p style={{ color: "#64748b", fontSize: "12px" }}>Shadow Entity • Former Human</p>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "14px" }}>
                <Card title="👤 Appearance" accent="#3b82f6">
                  {["সম্পূর্ণ কালো silhouette", "নীল glowing eyes", "Shadow smoke trail", "Floating dark cloak"].map(i => <T key={i} color="#94a3b8" size="12px">• {i}</T>)}
                </Card>
                <Card title="⚡ Weakness" accent="#ef4444">
                  {["আলোতে গেলে damage", "Light zone এ slow", "Mirror reflection ক্ষতি করে"].map(i => <T key={i} color="#94a3b8" size="12px">• {i}</T>)}
                </Card>
              </div>

              <Card title="🌀 Abilities" accent="#7c3aed">
                {[
                  { name: "Shadow Walk", ch: "Ch.1", desc: "Dark platform দিয়ে হাঁটতে পারে, wall ও pass করতে পারে" },
                  { name: "Shadow Dash", ch: "Ch.1", desc: "দ্রুত অল্প দূর teleport, light trap এড়ানো" },
                  { name: "Shadow Switch", ch: "Ch.3", desc: "Dark mechanism activate করে door খোলে" },
                  { name: "Shadow Teleport", ch: "Ch.4", desc: "Long range teleport, maze puzzle solve করে" },
                ].map(a => (
                  <div key={a.name} style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "10px" }}>
                    <Badge text={a.ch} color="#7c3aed" />
                    <div>
                      <T color="#c4b5fd" bold size="13px">{a.name}</T>
                      <T color="#94a3b8" size="12px">{a.desc}</T>
                    </div>
                  </div>
                ))}
              </Card>
            </div>

            {/* Yuuna */}
            <div style={{
              background: "linear-gradient(135deg, #1a1a0a, #2e2a0a)",
              border: "1px solid #fbbf2440",
              borderRadius: "14px",
              padding: "24px"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "16px" }}>
                <div style={{
                  width: "64px", height: "64px",
                  background: "linear-gradient(135deg, #451a03, #78350f)",
                  borderRadius: "50%",
                  border: "2px solid #fbbf24",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "28px",
                  boxShadow: "0 0 20px #fbbf2460"
                }}>✨</div>
                <div>
                  <h2 style={{ color: "#fde68a", fontSize: "22px", fontFamily: "Georgia, serif" }}>Yuuna</h2>
                  <p style={{ color: "#78716c", fontSize: "12px" }}>Light Entity • Former Human</p>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "14px" }}>
                <Card title="👤 Appearance" accent="#fbbf24">
                  {["White glowing body", "Floating hair (light particles)", "Soft light aura", "Golden particle trail"].map(i => <T key={i} color="#94a3b8" size="12px">• {i}</T>)}
                </Card>
                <Card title="⚡ Weakness" accent="#ef4444">
                  {["অন্ধকারে weak", "Dark zone এ slow", "Shadow attack ক্ষতি করে"].map(i => <T key={i} color="#94a3b8" size="12px">• {i}</T>)}
                </Card>
              </div>

              <Card title="🌟 Abilities" accent="#f59e0b">
                {[
                  { name: "Light Beam", ch: "Ch.2", desc: "আলোর beam ছোঁড়ে, dark switch activate করে, শত্রু দূর করে" },
                  { name: "Mirror Reflection", ch: "Ch.2", desc: "Mirror দিয়ে beam redirect করে দূরের target activate করে" },
                  { name: "Light Platform", ch: "Ch.3", desc: "Temporary platform তৈরি করে যেটা শুধু light zone এ থাকে" },
                ].map(a => (
                  <div key={a.name} style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "10px" }}>
                    <Badge text={a.ch} color="#f59e0b" />
                    <div>
                      <T color="#fde68a" bold size="13px">{a.name}</T>
                      <T color="#94a3b8" size="12px">{a.desc}</T>
                    </div>
                  </div>
                ))}
              </Card>
            </div>
          </div>
        );

      case "maps":
        const chapters = [
          {
            num: "01", name: "Lost Shadow", color: "#3b82f6",
            env: ["Dark Forest", "Broken Statues", "Glowing Insects"],
            flow: ["🌑 Start — Kaen জেগে উঠে", "🌲 Dark Forest walk", "🌉 Broken Bridge Puzzle", "🔦 Light Beam এড়ানো", "🔀 Shadow Switch activate", "⛰️ Cliff edge", "✨ Yuuna দেখা যায় দূরে"],
            puzzles: ["Light beam avoid করে dark path খুঁজে বের করা", "Shadow switch দিয়ে bridge repair", "Darkness এর ভেতর দিয়ে secret passage"],
            new_ability: "Shadow Walk + Dash",
            boss: "নেই (intro chapter)"
          },
          {
            num: "02", name: "Girl of Light", color: "#fbbf24",
            env: ["Crystal Cave", "Reflective Walls", "Glowing Crystals"],
            flow: ["✨ Start — Yuuna control", "💎 Light Corridor", "🪞 Mirror Puzzle Room", "💡 Crystal Chamber", "🤝 Kaen ও Yuuna প্রথম কথা বলে"],
            puzzles: ["Mirror দিয়ে beam redirect করে door open", "3টি crystal একসাথে activate", "Light ও Shadow zone boundary cross"],
            new_ability: "Light Beam + Mirror Reflection",
            boss: "নেই"
          },
          {
            num: "03", name: "Echoing Ruins", color: "#22c55e",
            env: ["Ancient Ruins", "Giant Doors", "Moving Platforms"],
            flow: ["🏛️ Ruins entrance", "🔄 Dual Switch Room (first co-op puzzle)", "👹 Shadow Beast Area", "🌉 Light Bridge Puzzle", "🔑 Ruins Core — Mirror of Arodis সম্পর্কে জানা"],
            puzzles: ["Dual switch — Kaen ও Yuuna একসাথে activate করে", "Shadow beast থেকে escape", "Light bridge তৈরি করে chasm পার হওয়া"],
            new_ability: "Shadow Switch + Light Platform",
            boss: "Shadow Beast (mini-boss)"
          },
          {
            num: "04", name: "Endless Labyrinth", color: "#a855f7",
            env: ["Maze Ruins", "Moving Walls", "Traps"],
            flow: ["🌀 Maze entrance", "⏱️ Timing Trap Section", "🤝 Co-op Puzzle Room", "💔 Yuuna এর hope হারানো", "❤️ Kaen Yuuna কে hope দেয়", "🚪 Labyrinth exit"],
            puzzles: ["Moving wall timing puzzle", "Shadow teleport দিয়ে maze skip", "Two-character synchronized door puzzle", "Trap room co-op escape"],
            new_ability: "Shadow Teleport (Kaen)",
            boss: "নেই (emotional chapter)"
          },
          {
            num: "05", name: "Mirror of Arodis", color: "#f43f5e",
            env: ["Floating Ruins", "Giant Mirror Chamber", "Glowing Portals"],
            flow: ["🌌 Floating Ruins approach", "🔮 Mirror Chamber entrance", "⬛ Shadow Path activate", "🌟 Light Beam reflection setup", "⚡ Mirror Energy charge", "🌀 Portal open", "🎬 Final scene — Railway Station"],
            puzzles: ["Shadow path — Kaen অন্ধকার দিয়ে mirror base activate করে", "Light beam 4টি mirror দিয়ে redirect করে", "Dual activation — দুজন একসাথে mirror charge করে", "Final portal unlock"],
            new_ability: "Full ability unlocked",
            boss: "Mirror of Arodis (final puzzle boss)"
          },
        ];

        return (
          <div>
            {chapters.map(ch => (
              <div key={ch.num} style={{
                background: "linear-gradient(135deg, #0f0f23, #1a1a35)",
                border: `1px solid ${ch.color}40`,
                borderLeft: `4px solid ${ch.color}`,
                borderRadius: "12px",
                padding: "20px",
                marginBottom: "16px"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
                  <div style={{
                    background: `${ch.color}20`,
                    border: `1px solid ${ch.color}`,
                    color: ch.color,
                    width: "40px", height: "40px",
                    borderRadius: "50%",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: "bold", fontSize: "16px"
                  }}>{ch.num}</div>
                  <div>
                    <T color={ch.color} bold size="16px">Chapter {ch.num} — {ch.name}</T>
                    <div>{ch.env.map(e => <Badge key={e} text={e} color={ch.color} />)}</div>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <div>
                    <T color="#64748b" size="11px" bold>LEVEL FLOW</T>
                    {ch.flow.map((f, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "8px", marginBottom: "4px" }}>
                        {i < ch.flow.length - 1 && <span style={{ color: "#334155", marginTop: "2px" }}>│</span>}
                        {i === ch.flow.length - 1 && <span style={{ color: ch.color, marginTop: "2px" }}>◉</span>}
                        <T size="11px" color="#94a3b8">{f}</T>
                      </div>
                    ))}
                  </div>
                  <div>
                    <T color="#64748b" size="11px" bold>PUZZLES</T>
                    {ch.puzzles.map(p => <T key={p} size="11px" color="#94a3b8">🧩 {p}</T>)}
                    <div style={{ marginTop: "10px" }}>
                      <T color="#64748b" size="11px" bold>NEW ABILITY</T>
                      <Badge text={ch.new_ability} color={ch.color} />
                    </div>
                    <div style={{ marginTop: "8px" }}>
                      <T color="#64748b" size="11px" bold>BOSS</T>
                      <T size="11px" color="#f87171">{ch.boss}</T>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );

      case "code":
        return (
          <div>
            <Card title="📜 character_base.gd — Shared Base Class" accent="#3b82f6">
              deBlock code={`# character_base.gd
extends CharacterBody2D

# Health & State
var health: float = 100.0
var max_health: float = 100.0
var is_alive: bool = true
var is_active: bool = false  # Only active character receives input

# Movement
const SPEED = 180.0
const JUMP_VELOCITY = -380.0
var gravity = ProjectSettings.get_setting("physics/2d/default_gravity")

# Zone damage
var damage_per_second: float = 20.0

func _physics_process(delta):
    if not is_active:
        return
    apply_gravity(delta)
    handle_movement()
    check_zone_damage(delta)
    move_and_slide()

func apply_gravity(delta):
    if not is_on_floor():
        velocity.y += gravity * delta

func handle_movement():
    var direction = Input.get_axis("ui_left", "ui_right")
    velocity.x = direction * SPEED if direction else move_toward(velocity.x, 0, SPEED)
    if Input.is_action_just_pressed("jump") and is_on_floor():
        velocity.y = JUMP_VELOCITY

func take_damage(amount: float):
    health -= amount
    if health <= 0:
        die()

func check_zone_damage(delta):
    pass  # Override in subclass

func die():
    is_alive = false
    emit_signal("player_died")`} />
            </Card>

            <Card title="📜 kaen.gd — Shadow Character" accent="#7c3aed">
              <CodeBlock code={`# kaen.gd
extends "res://scripts/player/character_base.gd"

# Shadow abilities
var can_shadow_dash: bool = true
var dash_cooldown: float = 0.8
var dash_timer: float = 0.0
var can_teleport: bool = false  # Unlocked in Chapter 4

# Shadow zone tracking
var in_light_zone: bool = false

func _process(delta):
    if not is_active:
        return
    update_dash_timer(delta)

    # Ability inputs
    if Input.is_action_just_pressed("ability_1"):
        shadow_dash()
    if Input.is_action_just_pressed("ability_2") and can_teleport:
        shadow_teleport()
    if Input.is_action_just_pressed("ability_3"):
        activate_shadow_switch()

func shadow_dash():
    if not can_shadow_dash:
        return
    var direction = Vector2(Input.get_axis("ui_left","ui_right"), 0).normalized()
    if direction == Vector2.ZERO:
        direction = Vector2(1, 0)
    # Spawn shadow particles
    $DashParticles.emitting = true
    velocity = direction * 500.0
    can_shadow_dash = false
    dash_timer = dash_cooldown

func shadow_teleport():
    # Teleport to mouse/touch position if in dark zone
    var target = get_global_mouse_position()
    if is_dark_zone(target):
        global_position = target
        $TeleportParticles.emitting = true

func activate_shadow_switch():
    # Check nearby shadow switches
    var switches = get_tree().get_nodes_in_group("shadow_switches")
    for sw in switches:
        if global_position.distance_to(sw.global_position) < 80:
            sw.activate()

func check_zone_damage(delta):
    if in_light_zone:
        take_damage(damage_per_second * delta)

func update_dash_timer(delta):
    if not can_shadow_dash:
        dash_timer -= delta
        if dash_timer <= 0:
            can_shadow_dash = true

func is_dark_zone(pos: Vector2) -> bool:
    # Check light_system for zone type
    return LightSystem.is_dark_at(pos)`} />
            </Card>

            <Card title="📜 yuuna.gd — Light Character" accent="#f59e0b">
              <CodeBlock code={`# yuuna.gd
extends "res://scripts/player/character_base.gd"

var in_dark_zone: bool = false
var beam_active: bool = false

func _process(delta):
    if not is_active:
        return
    if Input.is_action_just_pressed("ability_1"):
        fire_light_beam()
    if Input.is_action_just_pressed("ability_2"):
        activate_mirror_reflection()
    if Input.is_action_just_pressed("ability_3"):
        create_light_platform()

func fire_light_beam():
    var beam = preload("res://scenes/objects/light_beam.tscn").instantiate()
    beam.direction = Vector2(sign(scale.x), 0)
    get_parent().add_child(beam)
    beam.global_position = global_position + Vector2(20 * sign(scale.x), 0)
    $BeamSound.play()

func activate_mirror_reflection():
    # Find nearby mirror
    var mirrors = get_tree().get_nodes_in_group("mirrors")
    for m in mirrors:
        if global_position.distance_to(m.global_position) < 100:
            m.toggle_reflection()

func create_light_platform():
    var platform = preload("res://scenes/objects/light_platform.tscn").instantiate()
    get_parent().add_child(platform)
    platform.global_position = global_position + Vector2(0, 50)
    # Platform টা 5 সেকেন্ড পর disappear হবে
    await get_tree().create_timer(5.0).timeout
    platform.queue_free()

func check_zone_damage(delta):
    if in_dark_zone:
        take_damage(damage_per_second * delta)`} />
            </Card>

            <Card title="📜 character_switcher.gd — Switch System" accent="#22c55e">
              <CodeBlock code={`# character_switcher.gd (Autoload/Singleton)
extends Node

var kaen: Node = null
var yuuna: Node = null
var active_character: String = "kaen"

signal character_switched(new_char: String)

func switch_character():
    if active_character == "kaen":
        set_active("yuuna")
    else:
        set_active("kaen")

func set_active(char_name: String):
    active_character = char_name
    kaen.is_active = (char_name == "kaen")
    yuuna.is_active = (char_name == "yuuna")
    # Camera follow করবে active character কে
    $Camera2D.remote_path = kaen.get_path() if char_name == "kaen" else yuuna.get_path()
    emit_signal("character_switched", char_name)
    # UI update
    HUD.update_active_character(char_name)`} />
            </Card>

            <Card title="📜 puzzle_manager.gd — Puzzle Logic" accent="#f43f5e">
              <CodeBlock code={`# puzzle_manager.gd
extends Node

var puzzle_state: Dictionary = {}

# Puzzle টা solve হয়েছে কিনা check করে
func check_puzzle(puzzle_id: String) -> bool:
    return puzzle_state.get(puzzle_id, false)

# Switch activate হলে call করা হয়
func on_switch_activated(switch_id: String):
    puzzle_state[switch_id] = true
    check_all_switches_for_door(switch_id)

func check_all_switches_for_door(switch_id: String):
    # এই switch এর সাথে কোন door linked তা find করে
    var linked_door = find_linked_door(switch_id)
    if linked_door == null:
        return
    var required = linked_door.required_switches
    var all_active = required.all(func(s): return puzzle_state.get(s, false))
    if all_active:
        linked_door.open()

func find_linked_door(switch_id: String):
    for door in get_tree().get_nodes_in_group("doors"):
        if switch_id in door.required_switches:
            return door
    return null`} />
            </Card>
          </div>
        );

      case "assets":
        return (
          <div>
            <Card title="🎨 Art Style Guide" accent="#ec4899">
              <T>Game টার visual style হবে <strong style={{color:"#f9a8d4"}}>Dark Silhouette</strong> — Limbo ও Inside এর মতো। কিন্তু এখানে color accent থাকবে shadow (নীল) ও light (সোনালী) দুটো।</T>
            </Card>

            <Card title="🖼️ Sprite Sheet List — Kaen" accent="#3b82f6">
              {[
                ["kaen_idle.png", "8 frames", "Shadow smoke effect সহ"],
                ["kaen_walk.png", "10 frames", "Shadow particle trail"],
                ["kaen_jump.png", "6 frames", "Dark energy trail"],
                ["kaen_dash.png", "5 frames", "Speed blur effect"],
                ["kaen_teleport.png", "8 frames", "Dissolve → reappear"],
                ["kaen_hurt.png", "4 frames", "Light damage effect"],
                ["kaen_switch_activate.png", "6 frames", "Hand glow animation"],
              ].map(([n, f, d]) => (
                <div key={n} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: "1px solid #1e293b" }}>
                  <T size="12px" color="#93c5fd">📄 {n}</T>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <Badge text={f} color="#3b82f6" />
                    <T size="11px" color="#64748b">{d}</T>
                  </div>
                </div>
              ))}
            </Card>

            <Card title="🖼️ Sprite Sheet List — Yuuna" accent="#fbbf24">
              {[
                ["yuuna_idle.png", "8 frames", "Light particle float"],
                ["yuuna_walk.png", "10 frames", "Glowing footsteps"],
                ["yuuna_jump.png", "6 frames", "Light trail"],
                ["yuuna_beam.png", "8 frames", "Beam fire animation"],
                ["yuuna_mirror.png", "6 frames", "Mirror activate"],
                ["yuuna_platform.png", "5 frames", "Platform create"],
                ["yuuna_hurt.png", "4 frames", "Shadow damage effect"],
              ].map(([n, f, d]) => (
                <div key={n} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: "1px solid #1e293b" }}>
                  <T size="12px" color="#fde68a">📄 {n}</T>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <Badge text={f} color="#fbbf24" />
                    <T size="11px" color="#64748b">{d}</T>
                  </div>
                </div>
              ))}
            </Card>

            <Card title="🌍 Environment Assets" accent="#22c55e">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                {[
                  { ch: "Ch.1 Dark Forest", items: ["dark_tree_tile.png", "forest_bg_layer1.png (fog)", "forest_bg_layer2.png (trees)", "glowing_insect.png (animated)", "broken_statue.png", "forest_ground_tile.png"] },
                  { ch: "Ch.2 Crystal Cave", items: ["crystal_blue.png (glow)", "crystal_wall_tile.png", "cave_bg.png", "mirror_surface.png", "crystal_ground.png", "light_corridor_bg.png"] },
                  { ch: "Ch.3 Ruins", items: ["ruin_pillar.png", "ruin_wall_tile.png", "ancient_door.png", "moving_platform.png", "ruin_bg_layer.png", "moss_detail.png"] },
                  { ch: "Ch.4 Labyrinth", items: ["maze_wall_tile.png", "moving_wall.png (animated)", "trap_spike.png", "labyrinth_bg.png", "dark_mist.png", "void_tile.png"] },
                  { ch: "Ch.5 Mirror Chamber", items: ["floating_ruin.png", "giant_mirror.png", "mirror_chamber_bg.png", "portal_effect.png (animated)", "energy_orb.png", "light_beam_trail.png"] },
                ].map(({ ch, items }) => (
                  <div key={ch} style={{ background: "#0a0a1a", borderRadius: "8px", padding: "10px" }}>
                    <T color="#22c55e" bold size="11px">{ch}</T>
                    {items.map(i => <T key={i} size="10px" color="#64748b">• {i}</T>)}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        );

      case "music":
        return (
          <div>
            <Card title="🎵 Music Tracks — Complete List" accent="#a855f7">
              {[
                { file: "theme_main.ogg", scene: "Main Menu", mood: "Mystery + Hope", duration: "2:30", style: "Solo piano, slow build, echo" },
                { file: "ch1_dark_forest.ogg", scene: "Chapter 1", mood: "Lonely, Eerie", duration: "3:00", style: "Ambient + distant piano, wind sound" },
                { file: "ch2_crystal_cave.ogg", scene: "Chapter 2", mood: "Wonder, Delicate", duration: "2:45", style: "Crystal synth, light piano, water drop" },
                { file: "ch3_echoing_ruins.ogg", scene: "Chapter 3", mood: "Tension, Ancient", duration: "3:15", style: "Orchestral strings, echo chamber" },
                { file: "ch4_labyrinth.ogg", scene: "Chapter 4", mood: "Urgency, Fear", duration: "2:30", style: "Pulse beat, dark ambient, heartbeat" },
                { file: "ch5_mirror.ogg", scene: "Chapter 5", mood: "Epic, Climax", duration: "4:00", style: "Full orchestra + choir, rising tension" },
                { file: "ending.ogg", scene: "Railway Station", mood: "Relief, Joy, Tears", duration: "3:30", style: "Piano + strings, warm, peaceful" },
                { file: "puzzle_solved.ogg", scene: "Puzzle Complete", mood: "Satisfaction", duration: "0:03", style: "Chime + sparkle sfx" },
              ].map(t => (
                <div key={t.file} style={{ padding: "10px 0", borderBottom: "1px solid #1e293b" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <T color="#c4b5fd" bold size="13px">🎵 {t.file}</T>
                    <Badge text={t.duration} color="#a855f7" />
                  </div>
                  <T size="11px" color="#64748b">{t.scene} | {t.mood}</T>
                  <T size="11px" color="#94a3b8">Style: {t.style}</T>
                </div>
              ))}
            </Card>

            <Card title="🔊 Sound Effects — Complete List" accent="#06b6d4">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                {[
                  { cat: "⬛ Kaen SFX", sounds: ["shadow_walk.ogg — soft dark step", "shadow_dash.ogg — whoosh + dark", "shadow_teleport.ogg — dissolve sound", "kaen_hurt.ogg — light damage cry", "shadow_switch.ogg — mechanism click", "shadow_land.ogg — landing thud"] },
                  { cat: "✨ Yuuna SFX", sounds: ["yuuna_walk.ogg — light tinkling", "light_beam_fire.ogg — beam zap", "mirror_activate.ogg — glass chime", "platform_create.ogg — light shimmer", "yuuna_hurt.ogg — shadow hit sound", "yuuna_jump.ogg — float sound"] },
                  { cat: "🌍 Environment", sounds: ["forest_wind.ogg — ambient loop", "crystal_hum.ogg — cave ambient", "ruins_echo.ogg — stone echo", "door_open_light.ogg — light door", "door_open_shadow.ogg — dark door", "trap_trigger.ogg — mechanical click"] },
                  { cat: "🖥️ UI Sounds", sounds: ["menu_click.ogg — soft click", "menu_hover.ogg — light hover", "chapter_complete.ogg — fanfare", "game_over.ogg — sad tone", "save.ogg — soft chime", "character_switch.ogg — swap sound"] },
                ].map(({ cat, sounds }) => (
                  <div key={cat} style={{ background: "#0a0a1a", borderRadius: "8px", padding: "10px" }}>
                    <T color="#22d3ee" bold size="11px" mb="8px">{cat}</T>
                    {sounds.map(s => <T key={s} size="10px" color="#64748b">🔉 {s}</T>)}
                  </div>
                ))}
              </div>

              <div style={{ marginTop: "14px", background: "#0f172a", borderRadius: "8px", padding: "12px" }}>
                <T color="#06b6d4" bold size="12px">🎧 Free Music/Sound Resources</T>
                {[
                  "freesound.org — Free sound effects (CC license)",
                  "pixabay.com/music — Royalty-free ambient music",
                  "opengameart.org — Game-specific sounds",
                  "incompetech.com — Kevin MacLeod atmospheric music",
                  "LMMS / GarageBand — নিজে বানাতে পারো",
                ].map(r => <T key={r} size="11px" color="#94a3b8">• {r}</T>)}
              </div>
            </Card>
          </div>
        );

      case "ui":
        return (
          <div>
            <Card title="🖥️ Main Menu Design" accent="#ec4899">
              <T color="#94a3b8">Background: Dark forest silhouette, glowing moon, particle effects, slow parallax scroll।</T>
              <div style={{ background: "#050510", borderRadius: "10px", padding: "20px", textAlign: "center", marginTop: "10px", border: "1px solid #ec489940" }}>
                <T color="#e2e8f0" size="20px" bold mb="4px">🪞 Beyond the Mirror</T>
                <T color="#94a3b8" size="11px" mb="20px">A Shadow & Light Adventure</T>
                {["▶  Start Game", "📖  Continue", "⚙️  Settings", "ℹ️  Credits", "✕  Exit"].map(btn => (
                  <div key={btn} style={{
                    background: "#0f0f23",
                    border: "1px solid #ec489940",
                    borderRadius: "6px",
                    padding: "8px 24px",
                    margin: "4px auto",
                    maxWidth: "180px",
                    color: "#e2e8f0",
                    fontSize: "12px",
                    cursor: "pointer"
                  }}>{btn}</div>
                ))}
              </div>
            </Card>

            <Card title="📱 In-Game HUD Layout" accent="#22c55e">
              <div style={{ background: "#050510", borderRadius: "10px", padding: "12px", border: "1px solid #22c55e40", position: "relative", minHeight: "180px" }}>
                {/* Top left */}
                <div style={{ position: "absolute", top: "10px", left: "10px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <div style={{ width: "30px", height: "30px", background: "#1e1b4b", borderRadius: "50%", border: "2px solid #3b82f6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>🌑</div>
                  <div>
                    <div style={{ background: "#1e3a5f", height: "4px", width: "80px", borderRadius: "2px" }}>
                      <div style={{ background: "#3b82f6", height: "4px", width: "60px", borderRadius: "2px" }}></div>
                    </div>
                    <T size="9px" color="#64748b">Kaen HP</T>
                  </div>
                </div>
                {/* Top right */}
                <div style={{ position: "absolute", top: "10px", right: "10px" }}>
                  <T size="10px" color="#94a3b8">Ch.1 — Lost Shadow</T>
                </div>
                {/* Middle */}
                <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", textAlign: "center" }}>
                  <T size="9px" color="#334155">GAME AREA</T>
                </div>
                {/* Bottom left */}
                <div style={{ position: "absolute", bottom: "10px", left: "10px" }}>
                  <div style={{ width: "50px", height: "50px", background: "#0f0f23", border: "1px solid #334155", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <T size="9px" color="#64748b">🕹️</T>
                  </div>
                </div>
                {/* Bottom right */}
                <div style={{ position: "absolute", bottom: "10px", right: "10px", display: "flex", gap: "6px" }}>
                  {["💨", "🌑", "🔄"].map(b => (
                    <div key={b} style={{ width: "34px", height: "34px", background: "#0f0f23", border: "1px solid #334155", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>{b}</div>
                  ))}
                </div>
              </div>
              <T size="11px" color="#64748b" mb="0">Left: Joystick | Right: Jump, Ability 1, Ability 2, Switch | Top: HP + Chapter name</T>
            </Card>

            <Card title="⏸️ Pause Menu" accent="#f59e0b">
              {["▶  Resume", "🔁  Restart Chapter", "⚙️  Settings", "🏠  Main Menu"].map(b => (
                <div key={b} style={{ background: "#0f0f23", border: "1px solid #f59e0b30", borderRadius: "6px", padding: "8px 16px", marginBottom: "6px", color: "#fde68a", fontSize: "12px" }}>{b}</div>
              ))}
            </Card>
          </div>
        );

      case "dialogue":
        const dialogues = [
          {
            scene: "Chapter 1 — Awakening", color: "#3b82f6",
            lines: [
              { char: "Kaen", text: "…আমি কোথায়? এটা কী হলো আমার সাথে?", type: "shadow" },
              { char: "Kaen", text: "আমি… আমি shadow হয়ে গেছি? এটা সত্যি নাকি?", type: "shadow" },
            ]
          },
          {
            scene: "Chapter 1 → 2 — First Meeting", color: "#fbbf24",
            lines: [
              { char: "Yuuna", text: "থামো… তুমি কি shadow দের একজন না?", type: "light" },
              { char: "Kaen", text: "আমি… আমি মানুষ ছিলাম। এই জায়গায় আসার আগে।", type: "shadow" },
              { char: "Yuuna", text: "আমিও।", type: "light" },
              { char: "Kaen", text: "তুমিও আটকা পড়েছো?", type: "shadow" },
              { char: "Yuuna", text: "হ্যাঁ। কিন্তু একা থাকলে কেউই বের হতে পারবো না।", type: "light" },
            ]
          },
          {
            scene: "Chapter 3 — Ruins Discovery", color: "#22c55e",
            lines: [
              { char: "Yuuna", text: "এই ruins গুলো অনেক পুরনো মনে হচ্ছে।", type: "light" },
              { char: "Kaen", text: "মনে হচ্ছে কাউকে trap করার জন্য বানানো।", type: "shadow" },
              { char: "Yuuna", text: "…বা কিছু।", type: "light" },
              { char: "Kaen", text: "এই inscription টা দেখো — 'Mirror of Arodis'।", type: "shadow" },
              { char: "Yuuna", text: "এই mirror-ই আমাদের এখানে এনেছে। মানে এটাই আমাদের বের করতে পারবে।", type: "light" },
            ]
          },
          {
            scene: "Chapter 4 — Losing Hope", color: "#a855f7",
            lines: [
              { char: "Yuuna", text: "Kaen… আমার মনে হচ্ছে আমরা আর ফিরতে পারবো না।", type: "light" },
              { char: "Kaen", text: "তুমি এখন ক্লান্ত। সবাই ক্লান্ত হয়।", type: "shadow" },
              { char: "Yuuna", text: "না, এটা ক্লান্তি না। আমি scared।", type: "light" },
              { char: "Kaen", text: "আমিও। কিন্তু তুমি একা না এই fear টা face করতে। আমি আছি।", type: "shadow" },
              { char: "Yuuna", text: "…ধন্যবাদ।", type: "light" },
            ]
          },
          {
            scene: "Chapter 5 — Mirror Chamber", color: "#f43f5e",
            lines: [
              { char: "Yuuna", text: "এই mirror… এটা alive মনে হচ্ছে।", type: "light" },
              { char: "Kaen", text: "হয়তো এটাই আমাদের এখানে এনেছিল।", type: "shadow" },
              { char: "Yuuna", text: "তাহলে এটা আমাদের ফেরতও পাঠাতে পারবে।", type: "light" },
              { char: "Kaen", text: "একসাথে activate করতে হবে। Shadow এবং Light দুটোই।", type: "shadow" },
              { char: "Yuuna", text: "আমরা পারবো।", type: "light" },
            ]
          },
          {
            scene: "🎬 Ending — Railway Station", color: "#fde68a",
            lines: [
              { char: "Yuuna", text: "Kaen?", type: "light" },
              { char: "Kaen", text: "…Yuuna?", type: "shadow" },
              { char: "Yuuna", text: "তাহলে সেটা সত্যি ছিল।", type: "light" },
              { char: "Kaen", text: "আমরা ফিরে এসেছি।", type: "shadow" },
              { char: "Narrator", text: "[Yuuna হাসে। Kaen তার হাত ধরে। Screen fade to black.]", type: "narration" },
            ]
          },
        ];

        return (
          <div>
            {dialogues.map(d => (
              <Card key={d.scene} title={`📍 ${d.scene}`} accent={d.color}>
                {d.lines.map((line, i) => (
                  <div key={i} style={{
                    display: "flex",
                    flexDirection: line.type === "shadow" ? "row" : "row-reverse",
                    gap: "10px",
                    marginBottom: "10px",
                    alignItems: "flex-start"
                  }}>
                    <div style={{
                      minWidth: "32px", height: "32px",
                      background: line.type === "shadow" ? "#1e1b4b" : line.type === "light" ? "#451a03" : "#1e293b",
                      borderRadius: "50%",
                      border: `1px solid ${line.type === "shadow" ? "#3b82f6" : line.type === "light" ? "#fbbf24" : "#64748b"}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "14px"
                    }}>
                      {line.type === "shadow" ? "🌑" : line.type === "light" ? "✨" : "📖"}
                    </div>
                    <div style={{
                      background: line.type === "shadow" ? "#0f0f23" : line.type === "light" ? "#1a1500" : "#0f172a",
                      border: `1px solid ${line.type === "shadow" ? "#3b82f620" : line.type === "light" ? "#fbbf2420" : "#33415530"}`,
                      borderRadius: "10px",
                      padding: "8px 12px",
                      maxWidth: "80%"
                    }}>
                      <T size="10px" color={line.type === "shadow" ? "#93c5fd" : line.type === "light" ? "#fde68a" : "#64748b"} bold mb="2px">{line.char}</T>
                      <T size="12px" color={line.type === "narration" ? "#64748b" : "#e2e8f0"} mb="0">{line.type === "narration" ? <em>{line.text}</em> : line.text}</T>
                    </div>
                  </div>
                ))}
              </Card>
            ))}
          </div>
        );

      case "roadmap":
        return (
          <div>
            <Card title="🚀 Development Roadmap" accent="#22c55e">
              {[
                { phase: "Phase 1", title: "Core Prototype", duration: "2–3 সপ্তাহ", color: "#22c55e", tasks: ["Godot project setup", "Kaen basic movement", "Yuuna basic movement", "Character switch system", "Light/Shadow zone damage", "Simple tilemap"] },
                { phase: "Phase 2", title: "Chapter 1 Complete", duration: "3–4 সপ্তাহ", color: "#3b82f6", tasks: ["Dark Forest level design", "Shadow dash ability", "Basic puzzle (bridge)", "Enemy-less gameplay", "Basic HUD", "Chapter 1 dialogue"] },
                { phase: "Phase 3", title: "Chapter 2 + 3", duration: "4–5 সপ্তাহ", color: "#a855f7", tasks: ["Crystal Cave + Ruins", "Yuuna abilities", "Mirror reflection puzzle", "Dual switch puzzle", "Shadow Beast enemy", "Main menu"] },
                { phase: "Phase 4", title: "Chapter 4 + 5", duration: "4–5 সপ্তাহ", color: "#f59e0b", tasks: ["Labyrinth level", "Shadow teleport", "Final mirror chamber", "Boss puzzle", "Full dialogue system", "Save/Load system"] },
                { phase: "Phase 5", title: "Polish + Release", duration: "3–4 সপ্তাহ", color: "#f43f5e", tasks: ["Music + SFX integration", "Cutscene animation", "Mobile controls polish", "Performance optimization", "Bug fixing", "Play Store / Itch.io publish"] },
              ].map(p => (
                <div key={p.phase} style={{
                  display: "flex",
                  gap: "14px",
                  marginBottom: "16px",
                  alignItems: "flex-start"
                }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div style={{
                      width: "36px", height: "36px",
                      background: `${p.color}20`,
                      border: `2px solid ${p.color}`,
                      borderRadius: "50%",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: p.color,
                      fontSize: "11px",
                      fontWeight: "bold"
                    }}>{p.phase.slice(-1)}</div>
                    <div style={{ width: "2px", flex: 1, background: `${p.color}30`, minHeight: "60px" }}></div>
                  </div>
                  <div style={{ flex: 1, paddingBottom: "6px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                      <T color={p.color} bold size="14px" mb="0">{p.phase}: {p.title}</T>
                      <Badge text={p.duration} color={p.color} />
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                      {p.tasks.map(t => (
                        <div key={t} style={{
                          background: "#0f0f23",
                          border: `1px solid ${p.color}30`,
                          borderRadius: "4px",
                          padding: "3px 8px",
                          fontSize: "10px",
                          color: "#94a3b8"
                        }}>✓ {t}</div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </Card>

            <Card title="💡 Tools You'll Need" accent="#06b6d4">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                {[
                  { tool: "Godot Engine 4", use: "Game development", free: true },
                  { tool: "Aseprite / Libresprite", use: "Pixel art sprites", free: true },
                  { tool: "GIMP / Krita", use: "Background art", free: true },
                  { tool: "LMMS / Audacity", use: "Music & Sound", free: true },
                  { tool: "VS Code", use: "GDScript editing", free: true },
                  { tool: "Tiled Map Editor", use: "Level design", free: true },
                ].map(t => (
                  <div key={t.tool} style={{ background: "#0a0a1a", borderRadius: "8px", padding: "10px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <T color="#7dd3fc" bold size="12px" mb="2px">{t.tool}</T>
                      <Badge text="FREE" color="#22c55e" />
                    </div>
                    <T size="11px" color="#64748b" mb="0">{t.use}</T>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div style={{
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      background: "#050510",
      minHeight: "100vh",
      color: "#e2e8f0",
      display: "flex",
      flexDirection: "column"
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(90deg, #0a0a2e, #1a0a3e)",
        borderBottom: "1px solid #1e3a5f",
        padding: "14px 20px",
        display: "flex",
        alignItems: "center",
        gap: "12px"
      }}>
        <span style={{ fontSize: "24px" }}>🪞</span>
        <div>
          <div style={{ color: "#e2e8f0", fontWeight: "700", fontSize: "16px", letterSpacing: "1px" }}>Beyond the Mirror</div>
          <div style={{ color: "#64748b", fontSize: "11px" }}>Full Game Development Plan</div>
        </div>
      </div>

      {/* Nav */}
      <div style={{
        display: "flex",
        overflowX: "auto",
        gap: "4px",
        padding: "10px 16px",
        background: "#0a0a1a",
        borderBottom: "1px solid #1e293b"
      }}>
        {sections.map(s => (
          <button
            key={s.id}
            onClick={() => setActive(s.id)}
            style={{
              background: active === s.id ? "#1e3a5f" : "transparent",
              border: active === s.id ? "1px solid #3b82f6" : "1px solid #1e293b",
              borderRadius: "6px",
              padding: "6px 12px",
              color: active === s.id ? "#7dd3fc" : "#64748b",
              fontSize: "11px",
              cursor: "pointer",
              whiteSpace: "nowrap",
              transition: "all 0.2s"
            }}
          >{s.label}</button>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: "20px", maxWidth: "800px", margin: "0 auto", width: "100%" }}>
        {renderSection()}
      </div>
    </div>
  );
}
