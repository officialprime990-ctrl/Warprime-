extends Node3D

const PlayerScript = preload("res://scripts/player.gd")
const EnemyScript = preload("res://scripts/enemy.gd")
const WORLD_SIZE := 180.0

var player: CharacterBody3D
var camera: Camera3D
var hud: CanvasLayer
var menu: Control
var objective_label: Label
var status_label: Label
var health_label: Label
var enemy_count := 0
var enemies_left := 0
var mission_started := false
var mission_complete := false
var fire_cooldown := 0.0
var touch_look := false
var look_touch_index := -1
var last_touch_pos := Vector2.ZERO
var intro_layer: Control
var intro_title: Label
var intro_line: Label
var intro_enter: Button
var title_label: Label
var player_name_tag: Label3D
var intro_left_door: ColorRect
var intro_right_door: ColorRect
var squadmates: Array[Node3D] = []
var squad_names: Array[String] = []
var mobile_buttons: Array[Button] = []
var extraction: Area3D
var player_health := 100.0
var hit_flash: ColorRect

func _ready() -> void:
    if OS.has_feature("mobile"):
        DisplayServer.screen_set_orientation(DisplayServer.SCREEN_SENSOR_LANDSCAPE)
    _configure_input()
    _build_world()
    _build_player()
    _build_hud()
    _show_intro()
    Input.mouse_mode = Input.MOUSE_MODE_VISIBLE

func _configure_input() -> void:
    var binds := {"move_forward": [KEY_W, KEY_UP], "move_back": [KEY_S, KEY_DOWN], "move_left": [KEY_A, KEY_LEFT], "move_right": [KEY_D, KEY_RIGHT], "sprint": [KEY_SHIFT]}
    for action in binds:
        if not InputMap.has_action(action):
            InputMap.add_action(action)
        for key in binds[action]:
            var event := InputEventKey.new()
            event.physical_keycode = key
            if not InputMap.action_has_event(action, event):
                InputMap.action_add_event(action, event)
    if not InputMap.has_action("fire"):
        InputMap.add_action("fire")
        var mouse := InputEventMouseButton.new()
        mouse.button_index = MOUSE_BUTTON_LEFT
        InputMap.action_add_event("fire", mouse)

func _build_world() -> void:
    var env_node := WorldEnvironment.new()
    var env := Environment.new()
    env.background_mode = Environment.BG_SKY
    var sky := Sky.new()
    var sky_mat := ProceduralSkyMaterial.new()
    sky_mat.sky_top_color = Color("344852")
    sky_mat.sky_horizon_color = Color("c2a77f")
    sky_mat.ground_bottom_color = Color("242622")
    sky_mat.ground_horizon_color = Color("88785f")
    sky.sky_material = sky_mat
    env.sky = sky
    env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
    env.ambient_light_color = Color("9ba59a")
    env.ambient_light_energy = 0.55
    env.tonemap_mode = Environment.TONE_MAPPER_FILMIC
    env_node.environment = env
    add_child(env_node)

    var sun := DirectionalLight3D.new()
    sun.rotation_degrees = Vector3(-42, -28, 0)
    sun.light_color = Color("ffe0b7")
    sun.light_energy = 1.45
    sun.shadow_enabled = true
    add_child(sun)

    _box("Ground", Vector3(0, -0.35, 0), Vector3(WORLD_SIZE, 0.7, WORLD_SIZE), Color("4c4c3d"), true)
    _box("Dust road", Vector3(0, 0.015, -5), Vector3(160, 0.035, 11), Color("746952"), false)
    _box("Road shoulder", Vector3(0, 0.02, -5), Vector3(160, 0.04, 0.28), Color("aaa17d"), false)
    _make_hills()
    _make_buildings()
    _make_cover()
    _make_trees()
    _make_extraction()
    _make_fog_and_lights()

func _material(color: Color, roughness: float = 0.92, metallic: float = 0.0) -> StandardMaterial3D:
    var mat := StandardMaterial3D.new()
    mat.albedo_color = color
    mat.roughness = roughness
    mat.metallic = metallic
    return mat

func _box(label: String, pos: Vector3, size: Vector3, color: Color, collision: bool = false, parent: Node = self) -> Node3D:
    var root: Node3D = StaticBody3D.new() if collision else MeshInstance3D.new()
    root.name = label
    root.position = pos
    if collision:
        var mesh_node := MeshInstance3D.new()
        var mesh := BoxMesh.new()
        mesh.size = size
        mesh_node.mesh = mesh
        mesh_node.material_override = _material(color)
        root.add_child(mesh_node)
        var shape_node := CollisionShape3D.new()
        var shape := BoxShape3D.new()
        shape.size = size
        shape_node.shape = shape
        root.add_child(shape_node)
    else:
        var mesh := BoxMesh.new()
        mesh.size = size
        root.mesh = mesh
        root.material_override = _material(color)
    parent.add_child(root)
    return root

func _cylinder(label: String, pos: Vector3, radius: float, height: float, color: Color, parent: Node = self) -> MeshInstance3D:
    var node := MeshInstance3D.new()
    node.name = label
    node.position = pos
    var mesh := CylinderMesh.new()
    mesh.top_radius = radius
    mesh.bottom_radius = radius * 1.08
    mesh.height = height
    node.mesh = mesh
    node.material_override = _material(color)
    parent.add_child(node)
    return node

func _make_hills() -> void:
    var rng := RandomNumberGenerator.new()
    rng.seed = 9152026
    for i in range(42):
        var x := rng.randf_range(-88, 88)
        var z := rng.randf_range(-88, 88)
        if abs(x) < 32 and abs(z) < 30:
            continue
        var mound := MeshInstance3D.new()
        var mesh := SphereMesh.new()
        mesh.radius = rng.randf_range(5.5, 13.0)
        mesh.height = mesh.radius * 0.72
        mesh.radial_segments = 12
        mesh.rings = 6
        mound.mesh = mesh
        mound.position = Vector3(x, -0.8, z)
        mound.scale = Vector3(rng.randf_range(1.3, 2.5), 0.65, rng.randf_range(1.1, 2.0))
        mound.material_override = _material(Color("4e5144") if i % 2 == 0 else Color("565143"))
        add_child(mound)

func _make_buildings() -> void:
    # A compact, original battlefield outpost: broken concrete, corrugated roofs and warm windows.
    _box("East checkpoint shell", Vector3(27, 3.2, -27), Vector3(16, 6.4, 1.0), Color("77766d"), true)
    _box("East checkpoint side", Vector3(34.2, 2.6, -19), Vector3(1, 5.2, 16), Color("696d68"), true)
    _box("Watch post", Vector3(-34, 3.8, -35), Vector3(13, 7.6, 1.0), Color("77766d"), true)
    _box("Broken wall A", Vector3(-25, 1.25, -21), Vector3(8, 2.5, 0.7), Color("6c6c64"), true)
    _box("Broken wall B", Vector3(18, 1.8, 21), Vector3(0.8, 3.6, 10), Color("76756c"), true)
    _box("Barricade wall", Vector3(-5, 2.2, -44), Vector3(35, 4.4, 0.8), Color("716f64"), true)
    for x in [-39.0, -31.0, 26.0, 33.0]:
        _box("Window darkness", Vector3(x, 3.0, -26.43 if x > 0 else -35.43), Vector3(2.2, 1.65, 0.12), Color("262d2c"), false)
    _box("Sandbag berm one", Vector3(-11, 0.65, -3), Vector3(10, 1.3, 1.2), Color("887b5f"), true)
    _box("Sandbag berm two", Vector3(10, 0.55, 10), Vector3(8, 1.1, 1.0), Color("887b5f"), true)

func _make_cover() -> void:
    var rng := RandomNumberGenerator.new()
    rng.seed = 2401
    for i in range(24):
        var rock := MeshInstance3D.new()
        var mesh := SphereMesh.new()
        mesh.radius = rng.randf_range(0.45, 1.6)
        mesh.height = mesh.radius * 1.1
        mesh.radial_segments = 8
        mesh.rings = 4
        rock.mesh = mesh
        rock.position = Vector3(rng.randf_range(-48, 48), 0.15, rng.randf_range(-48, 48))
        rock.scale = Vector3(rng.randf_range(0.8, 2.4), 0.55, rng.randf_range(0.7, 1.5))
        rock.material_override = _material(Color("55534a") if i % 3 else Color("696457"))
        add_child(rock)

func _make_trees() -> void:
    var rng := RandomNumberGenerator.new()
    rng.seed = 801
    for i in range(34):
        var x := rng.randf_range(-79, 79)
        var z := rng.randf_range(-78, 76)
        if abs(x) < 27 and abs(z) < 34:
            continue
        var trunk := _cylinder("Tree trunk", Vector3(x, 2.4, z), 0.32, 4.8, Color("403d32"))
        var crown := MeshInstance3D.new()
        var mesh := SphereMesh.new()
        mesh.radius = rng.randf_range(2.2, 3.6)
        mesh.height = mesh.radius * 1.75
        mesh.radial_segments = 9
        mesh.rings = 5
        crown.mesh = mesh
        crown.position = Vector3(x, 5.6, z)
        crown.scale = Vector3(1.15, 1.0, 1.0)
        crown.material_override = _material(Color("39433a") if i % 2 else Color("42483a"))
        add_child(crown)

func _make_extraction() -> void:
    extraction = Area3D.new()
    extraction.name = "ExtractionZone"
    extraction.position = Vector3(0, 0.2, -63)
    var collision := CollisionShape3D.new()
    var shape := CylinderShape3D.new()
    shape.radius = 6.0
    shape.height = 2.0
    collision.shape = shape
    extraction.add_child(collision)
    var ring := MeshInstance3D.new()
    var torus := TorusMesh.new()
    torus.inner_radius = 5.6
    torus.outer_radius = 6.0
    ring.mesh = torus
    ring.position.y = 0.15
    ring.material_override = _material(Color("c69a5d"), 0.55, 0.2)
    extraction.add_child(ring)
    var beacon := OmniLight3D.new()
    beacon.position.y = 2.4
    beacon.light_color = Color("d3a45c")
    beacon.light_energy = 1.6
    beacon.omni_range = 10
    extraction.add_child(beacon)
    add_child(extraction)
    extraction.body_entered.connect(_on_extraction_entered)

func _make_fog_and_lights() -> void:
    # Atmosphere is handled by the WorldEnvironment; no volumetric fog on mobile.
    pass

func _build_player() -> void:
    player = CharacterBody3D.new()
    player.name = "Player"
    player.set_script(PlayerScript)
    player.position = Vector3(0, 1.05, 17)
    var capsule := CollisionShape3D.new()
    var shape := CapsuleShape3D.new()
    shape.radius = 0.42
    shape.height = 1.9
    capsule.shape = shape
    capsule.position.y = 0.92
    player.add_child(capsule)
    var uniform := _material(Color("4c5545"))
    var dark := _material(Color("30352f"))
    var skin := _material(Color("9b7556"))
    _model_capsule(player, "Torso", Vector3(0, 1.05, 0), 0.38, 0.9, uniform)
    _model_capsule(player, "Head", Vector3(0, 1.83, 0), 0.22, 0.4, skin)
    _model_sphere(player, "Helmet", Vector3(0, 2.02, 0), Vector3(0.26, 0.15, 0.28), dark)
    for side in [-1.0, 1.0]:
        _model_capsule(player, "Arm", Vector3(side * 0.46, 1.18, -0.06), 0.13, 0.67, uniform, Vector3(0, 0, side * -0.15))
        _model_capsule(player, "Leg", Vector3(side * 0.17, 0.40, 0.02), 0.15, 0.72, dark)
    _model_box(player, "Rifle", Vector3(0.32, 1.34, -0.45), Vector3(0.12, 0.12, 0.86), dark, Vector3(-8, 0, -8))
    player_name_tag = Label3D.new()
    player_name_tag.name = "CallsignTag"
    player_name_tag.text = "OPERATOR"
    player_name_tag.position = Vector3(0, 2.55, 0)
    player_name_tag.billboard = BaseMaterial3D.BILLBOARD_ENABLED
    player_name_tag.font_size = 24
    player_name_tag.modulate = Color("d7c49e")
    player.add_child(player_name_tag)
    var camera_pivot := Node3D.new()
    camera_pivot.name = "CameraPivot"
    camera_pivot.position = Vector3(0, 1.62, 0)
    player.add_child(camera_pivot)
    camera = Camera3D.new()
    camera.name = "FollowCamera"
    camera.position = Vector3(0.0, 1.3, 5.3)
    camera.rotation_degrees.x = -10
    camera.current = true
    camera.fov = 72
    camera_pivot.add_child(camera)
    player.set_meta("camera_pivot", camera_pivot)
    add_child(player)

    _spawn_squadmate("ECHO", Vector3(-2.4, 1.05, 21.0))
    _spawn_squadmate("MICAH", Vector3(2.4, 1.05, 22.5))
    _spawn_enemy("RAVEN", Vector3(-21, 1.0, -23))
    _spawn_enemy("MERCER", Vector3(19, 1.0, -35))
    _spawn_enemy("VOSS", Vector3(6, 1.0, -49))
    enemy_count = 3
    enemies_left = enemy_count

func _spawn_squadmate(unit_name: String, pos: Vector3) -> void:
    var bot := Node3D.new()
    bot.name = "Squad_" + unit_name
    bot.position = pos
    var uniform := _material(Color("46594c"))
    var dark := _material(Color("252e2b"))
    var skin := _material(Color("987454"))
    _model_capsule(bot, "Torso", Vector3(0, 1.05, 0), 0.38, 0.9, uniform)
    _model_capsule(bot, "Head", Vector3(0, 1.83, 0), 0.22, 0.4, skin)
    _model_sphere(bot, "Helmet", Vector3(0, 2.02, 0), Vector3(0.26, 0.15, 0.28), dark)
    for side in [-1.0, 1.0]:
        _model_capsule(bot, "Arm", Vector3(side * 0.46, 1.18, -0.06), 0.13, 0.67, uniform)
        _model_capsule(bot, "Leg", Vector3(side * 0.17, 0.40, 0.02), 0.15, 0.72, dark)
    _model_box(bot, "Rifle", Vector3(0.32, 1.34, -0.45), Vector3(0.12, 0.12, 0.86), dark)
    var tag := Label3D.new()
    tag.name = "CallsignTag"
    tag.text = unit_name
    tag.position = Vector3(0, 2.55, 0)
    tag.billboard = BaseMaterial3D.BILLBOARD_ENABLED
    tag.font_size = 24
    tag.modulate = Color("b8d0bd")
    bot.add_child(tag)
    add_child(bot)
    squadmates.append(bot)
    squad_names.append(unit_name)

func _update_squad_follow(delta: float) -> void:
    if player == null or not mission_started:
        return
    for i in range(squadmates.size()):
        var bot := squadmates[i]
        if not is_instance_valid(bot):
            continue
        var side := -1.0 if i == 0 else 1.0
        var target := player.global_position + player.global_transform.basis.x * side * 2.2 + player.global_transform.basis.z * (3.0 + i * 0.5)
        target.y = player.global_position.y
        var distance := bot.global_position.distance_to(target)
        if distance > 1.2:
            bot.global_position = bot.global_position.move_toward(target, minf(4.0 * delta, distance - 0.8))
            var flat_target := Vector3(player.global_position.x, bot.global_position.y, player.global_position.z)
            if bot.global_position.distance_to(flat_target) > 0.15:
                bot.look_at(flat_target, Vector3.UP)

func _model_capsule(parent: Node3D, label: String, pos: Vector3, radius: float, height: float, mat: Material, rot: Vector3 = Vector3.ZERO) -> void:
    var mesh_node := MeshInstance3D.new()
    mesh_node.name = label
    var mesh := CapsuleMesh.new()
    mesh.radius = radius
    mesh.height = height
    mesh.radial_segments = 8
    mesh.rings = 3
    mesh_node.mesh = mesh
    mesh_node.material_override = mat
    mesh_node.position = pos
    mesh_node.rotation = rot
    parent.add_child(mesh_node)

func _model_sphere(parent: Node3D, label: String, pos: Vector3, scale: Vector3, mat: Material) -> void:
    var mesh_node := MeshInstance3D.new()
    mesh_node.name = label
    var mesh := SphereMesh.new()
    mesh.radial_segments = 10
    mesh.rings = 5
    mesh_node.mesh = mesh
    mesh_node.material_override = mat
    mesh_node.position = pos
    mesh_node.scale = scale
    parent.add_child(mesh_node)

func _model_box(parent: Node3D, label: String, pos: Vector3, size: Vector3, mat: Material, rot: Vector3 = Vector3.ZERO) -> void:
    var mesh_node := MeshInstance3D.new()
    mesh_node.name = label
    var mesh := BoxMesh.new()
    mesh.size = size
    mesh_node.mesh = mesh
    mesh_node.material_override = mat
    mesh_node.position = pos
    mesh_node.rotation_degrees = rot
    parent.add_child(mesh_node)

func _spawn_enemy(unit_name: String, pos: Vector3) -> void:
    var enemy := StaticBody3D.new()
    enemy.name = "Hostile_" + unit_name
    enemy.set_script(EnemyScript)
    enemy.display_name = unit_name
    enemy.position = pos
    var shape_node := CollisionShape3D.new()
    var shape := CapsuleShape3D.new()
    shape.radius = 0.42
    shape.height = 1.9
    shape_node.shape = shape
    shape_node.position.y = 0.95
    enemy.add_child(shape_node)
    var uniform := _material(Color("524d42"))
    var dark := _material(Color("302f2a"))
    var skin := _material(Color("8b684e"))
    _model_capsule(enemy, "Torso", Vector3(0, 1.05, 0), 0.38, 0.9, uniform)
    _model_capsule(enemy, "Head", Vector3(0, 1.83, 0), 0.22, 0.4, skin)
    _model_sphere(enemy, "Helmet", Vector3(0, 2.02, 0), Vector3(0.26, 0.15, 0.28), dark)
    for side in [-1.0, 1.0]:
        _model_capsule(enemy, "Arm", Vector3(side * 0.46, 1.18, -0.06), 0.13, 0.67, uniform)
        _model_capsule(enemy, "Leg", Vector3(side * 0.17, 0.40, 0.02), 0.15, 0.72, dark)
    _model_box(enemy, "Weapon", Vector3(0.32, 1.34, -0.45), Vector3(0.12, 0.12, 0.86), dark)
    var name_tag := Label3D.new()
    name_tag.text = unit_name
    name_tag.position = Vector3(0, 2.55, 0)
    name_tag.billboard = BaseMaterial3D.BILLBOARD_ENABLED
    name_tag.font_size = 24
    name_tag.modulate = Color("d9c3a0")
    enemy.add_child(name_tag)
    enemy.tree_exited.connect(_on_enemy_removed)
    add_child(enemy)

func _build_hud() -> void:
    hud = CanvasLayer.new()
    hud.layer = 2
    add_child(hud)
    var root := Control.new()
    root.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
    root.mouse_filter = Control.MOUSE_FILTER_IGNORE
    hud.add_child(root)
    var topbar := ColorRect.new()
    topbar.color = Color(0.035, 0.047, 0.045, 0.82)
    topbar.position = Vector2(22, 18)
    topbar.size = Vector2(560, 86)
    root.add_child(topbar)
    title_label = _label("WAR PRIME  /  FRONTLINE", 18, Color("dbc8a4"), Vector2(42, 29), Vector2(490, 25), root)
    title_label.add_theme_font_size_override("font_size", 15)
    objective_label = _label("MISSION 01  •  SECURE THE EVAC POINT", 20, Color("f0ece4"), Vector2(42, 56), Vector2(510, 28), root)
    objective_label.add_theme_font_size_override("font_size", 18)
    health_label = _label("VITALS  100", 18, Color("c8c3b6"), Vector2(44, 116), Vector2(180, 28), root)
    status_label = _label("HOSTILES  3  /  EXTRACTION  63 m", 18, Color("dbb77a"), Vector2(44, 150), Vector2(400, 28), root)
    var cross := _label("+", 34, Color(1, 0.9, 0.73, 0.85), Vector2(-12, -19), Vector2(24, 38), root)
    cross.anchor_left = 0.5
    cross.anchor_right = 0.5
    cross.anchor_top = 0.5
    cross.anchor_bottom = 0.5
    cross.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
    cross.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
    var help := _label("WASD MOVE  •  SHIFT SPRINT  •  CLICK FIRE  •  MOUSE LOOK", 15, Color(0.9, 0.88, 0.8, 0.78), Vector2(24, -43), Vector2(700, 24), root)
    help.set_anchors_preset(Control.PRESET_BOTTOM_LEFT)
    help.add_theme_font_size_override("font_size", 13)
    hit_flash = ColorRect.new()
    hit_flash.color = Color(0.52, 0.08, 0.04, 0.0)
    hit_flash.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
    hit_flash.mouse_filter = Control.MOUSE_FILTER_IGNORE
    root.add_child(hit_flash)
    _make_mobile_controls(root)
    menu = _make_menu(root)
    intro_layer = _make_intro(root)

func _label(text: String, size: int, color: Color, pos: Vector2, dims: Vector2, parent: Control) -> Label:
    var label := Label.new()
    label.text = text
    label.position = pos
    label.size = dims
    label.add_theme_font_size_override("font_size", size)
    label.add_theme_color_override("font_color", color)
    parent.add_child(label)
    return label

func _make_menu(root: Control) -> Control:
    var shade := ColorRect.new()
    shade.name = "BriefingScreen"
    shade.color = Color(0.025, 0.035, 0.035, 0.93)
    shade.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
    root.add_child(shade)
    var panel := PanelContainer.new()
    panel.position = Vector2(44, 28)
    panel.size = Vector2(690, 660)
    var style := StyleBoxFlat.new()
    style.bg_color = Color(0.07, 0.085, 0.08, 0.98)
    style.border_color = Color("ad8e60")
    style.set_border_width_all(1)
    style.set_corner_radius_all(5)
    style.content_margin_left = 34
    style.content_margin_right = 34
    style.content_margin_top = 30
    style.content_margin_bottom = 30
    panel.add_theme_stylebox_override("panel", style)
    shade.add_child(panel)
    var column := VBoxContainer.new()
    column.add_theme_constant_override("separation", 9)
    panel.add_child(column)
    var eyebrow := Label.new()
    eyebrow.text = "A WAR PRIME ORIGINAL  /  OFFLINE VERTICAL SLICE"
    eyebrow.add_theme_font_size_override("font_size", 13)
    eyebrow.add_theme_color_override("font_color", Color("c6a879"))
    column.add_child(eyebrow)
    var heading := Label.new()
    heading.text = "FRONTLINE"
    heading.add_theme_font_size_override("font_size", 42)
    heading.add_theme_color_override("font_color", Color("f3eee3"))
    column.add_child(heading)
    var sub := Label.new()
    sub.text = "THE LAST EXTRACTION"
    sub.add_theme_font_size_override("font_size", 18)
    sub.add_theme_color_override("font_color", Color("c2c0b5"))
    column.add_child(sub)
    var divider := HSeparator.new()
    column.add_child(divider)
    var narrative := Label.new()
    narrative.text = "A remote outpost has gone dark. Move through the abandoned checkpoint, neutralize three hostile guards and reach the extraction marker. Keep your head down. Get your squad home."
    narrative.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
    narrative.custom_minimum_size.y = 66
    narrative.add_theme_font_size_override("font_size", 17)
    narrative.add_theme_color_override("font_color", Color("ddd9cf"))
    column.add_child(narrative)
    var inputrow := HBoxContainer.new()
    inputrow.add_theme_constant_override("separation", 10)
    column.add_child(inputrow)
    var call_label := Label.new()
    call_label.text = "CALLSIGN"
    call_label.custom_minimum_size.x = 100
    call_label.add_theme_font_size_override("font_size", 14)
    call_label.add_theme_color_override("font_color", Color("c6a879"))
    inputrow.add_child(call_label)
    var callsign := LineEdit.new()
    callsign.name = "Callsign"
    callsign.placeholder_text = "OPERATOR"
    callsign.text = "OPERATOR"
    callsign.custom_minimum_size = Vector2(270, 42)
    inputrow.add_child(callsign)
    var squad_label := Label.new()
    squad_label.text = "SQUAD NAMES  /  OFFLINE BOTS"
    squad_label.add_theme_font_size_override("font_size", 14)
    squad_label.add_theme_color_override("font_color", Color("c6a879"))
    column.add_child(squad_label)
    var bot1 := LineEdit.new()
    bot1.name = "SquadmateOne"
    bot1.placeholder_text = "TEAMMATE 01"
    bot1.text = "ECHO"
    bot1.custom_minimum_size = Vector2(0, 38)
    column.add_child(bot1)
    var bot2 := LineEdit.new()
    bot2.name = "SquadmateTwo"
    bot2.placeholder_text = "TEAMMATE 02"
    bot2.text = "MICAH"
    bot2.custom_minimum_size = Vector2(0, 38)
    column.add_child(bot2)
    var kitlabel := Label.new()
    kitlabel.text = "SELECT KIT"
    kitlabel.add_theme_font_size_override("font_size", 14)
    kitlabel.add_theme_color_override("font_color", Color("c6a879"))
    column.add_child(kitlabel)
    var kitrow := HBoxContainer.new()
    kitrow.add_theme_constant_override("separation", 8)
    column.add_child(kitrow)
    for kit in ["RIFLEMAN", "SCOUT", "MEDIC"]:
        var kitbutton := Button.new()
        kitbutton.text = kit
        kitbutton.custom_minimum_size = Vector2(142, 40)
        kitbutton.pressed.connect(func(): _select_kit(kit))
        kitrow.add_child(kitbutton)
    var start := Button.new()
    start.text = "DEPLOY  →"
    start.custom_minimum_size = Vector2(0, 50)
    start.add_theme_font_size_override("font_size", 19)
    start.pressed.connect(func(): _start_mission(callsign.text, bot1.text, bot2.text))
    column.add_child(start)
    var foot := Label.new()
    foot.text = "OFFLINE MISSION  •  2 LOCAL SQUAD BOTS  •  LANDSCAPE PLAY"
    foot.add_theme_font_size_override("font_size", 11)
    foot.add_theme_color_override("font_color", Color("9f9a8b"))
    column.add_child(foot)
    return shade

func _make_intro(root: Control) -> Control:
    var shade := ColorRect.new()
    shade.name = "CinematicIntro"
    shade.color = Color("080d0e")
    shade.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
    root.add_child(shade)
    intro_left_door = ColorRect.new()
    intro_left_door.color = Color("101719")
    intro_left_door.anchor_left = 0.0
    intro_left_door.anchor_right = 0.49
    intro_left_door.anchor_top = 0.12
    intro_left_door.anchor_bottom = 0.84
    shade.add_child(intro_left_door)
    intro_right_door = ColorRect.new()
    intro_right_door.color = Color("151c1d")
    intro_right_door.anchor_left = 0.51
    intro_right_door.anchor_right = 1.0
    intro_right_door.anchor_top = 0.12
    intro_right_door.anchor_bottom = 0.84
    shade.add_child(intro_right_door)
    var seam := ColorRect.new()
    seam.color = Color("9f8055")
    seam.anchor_left = 0.498
    seam.anchor_right = 0.502
    seam.anchor_top = 0.12
    seam.anchor_bottom = 0.84
    shade.add_child(seam)
    var top_bar := ColorRect.new()
    top_bar.color = Color("030506")
    top_bar.anchor_right = 1.0
    top_bar.anchor_bottom = 0.10
    shade.add_child(top_bar)
    var bottom_bar := ColorRect.new()
    bottom_bar.color = Color("030506")
    bottom_bar.anchor_left = 0.0
    bottom_bar.anchor_right = 1.0
    bottom_bar.anchor_top = 0.90
    bottom_bar.anchor_bottom = 1.0
    shade.add_child(bottom_bar)
    var eyebrow := _label("A WAR PRIME ORIGINAL  /  CINEMATIC OPENING", 14, Color("c3a477"), Vector2.ZERO, Vector2.ZERO, shade)
    eyebrow.anchor_right = 1.0
    eyebrow.offset_top = 130
    eyebrow.offset_bottom = 154
    eyebrow.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
    intro_title = _label("", 58, Color("f1ede4"), Vector2.ZERO, Vector2.ZERO, shade)
    intro_title.anchor_right = 1.0
    intro_title.offset_top = 268
    intro_title.offset_bottom = 348
    intro_title.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
    intro_title.pivot_offset = Vector2(640, 40)
    intro_title.modulate.a = 0.0
    intro_line = _label("", 21, Color("c7c2b7"), Vector2.ZERO, Vector2.ZERO, shade)
    intro_line.anchor_right = 1.0
    intro_line.offset_top = 365
    intro_line.offset_bottom = 407
    intro_line.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
    intro_line.modulate.a = 0.0
    var skip := Button.new()
    skip.text = "SKIP INTRO"
    skip.set_anchors_preset(Control.PRESET_TOP_RIGHT)
    skip.position = Vector2(-160, 30)
    skip.size = Vector2(150, 44)
    skip.pressed.connect(_show_briefing)
    shade.add_child(skip)
    intro_enter = Button.new()
    intro_enter.text = "ENTER BRIEFING  →"
    intro_enter.anchor_left = 0.5
    intro_enter.anchor_right = 0.5
    intro_enter.position = Vector2(-140, 555)
    intro_enter.size = Vector2(280, 56)
    intro_enter.modulate.a = 0.0
    intro_enter.disabled = true
    intro_enter.pressed.connect(_show_briefing)
    shade.add_child(intro_enter)
    return shade

func _show_intro() -> void:
    menu.visible = false
    intro_layer.visible = true
    player.locked = true
    var tween := create_tween()
    tween.tween_interval(0.5)
    tween.tween_callback(func(): intro_title.text = "A DOOR OPENS")
    tween.parallel().tween_property(intro_title, "modulate:a", 1.0, 0.7)
    tween.tween_callback(func(): intro_line.text = "NO FACE. NO RANK. ONLY THE TEAM BESIDE YOU.")
    tween.parallel().tween_property(intro_line, "modulate:a", 1.0, 0.6)
    tween.tween_interval(0.35)
    tween.tween_property(intro_left_door, "anchor_right", 0.12, 0.8)
    tween.parallel().tween_property(intro_right_door, "anchor_left", 0.88, 0.8)
    tween.tween_interval(0.3)
    tween.tween_callback(func(): intro_title.text = "WAR PRIME")
    tween.parallel().tween_property(intro_title, "scale", Vector2(1.12, 1.12), 0.7)
    tween.tween_property(intro_title, "scale", Vector2.ONE, 0.25)
    tween.tween_interval(0.4)
    tween.tween_property(intro_enter, "modulate:a", 1.0, 0.35)
    tween.tween_callback(func(): intro_enter.disabled = false)

func _select_kit(kit: String) -> void:
    status_label.text = "KIT SELECTED  /  " + kit

func _make_mobile_controls(root: Control) -> void:
    var pad := Control.new()
    pad.name = "TouchControls"
    pad.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
    pad.mouse_filter = Control.MOUSE_FILTER_IGNORE
    root.add_child(pad)
    var positions := {"◀": Vector2(36, 565), "▶": Vector2(148, 565), "▲": Vector2(92, 510), "▼": Vector2(92, 620)}
    var actions := {"◀": "move_left", "▶": "move_right", "▲": "move_forward", "▼": "move_back"}
    for caption in positions:
        var b := Button.new()
        b.text = caption
        b.set_anchors_preset(Control.PRESET_BOTTOM_LEFT)
        b.position = positions[caption] - Vector2(0, 720)
        b.size = Vector2(64, 58)
        b.modulate = Color(1, 1, 1, 0.72)
        pad.add_child(b)
        var action: String = actions[caption]
        b.button_down.connect(func(): Input.action_press(action))
        b.button_up.connect(func(): Input.action_release(action))
        mobile_buttons.append(b)
    var fire := Button.new()
    fire.text = "FIRE"
    fire.set_anchors_preset(Control.PRESET_BOTTOM_RIGHT)
    fire.position = Vector2(-144, -150)
    fire.size = Vector2(112, 76)
    fire.add_theme_font_size_override("font_size", 20)
    fire.modulate = Color(1, 0.92, 0.8, 0.85)
    fire.button_down.connect(func(): Input.action_press("fire"))
    fire.button_up.connect(func(): Input.action_release("fire"))
    pad.add_child(fire)
    var sprint_button := Button.new()
    sprint_button.text = "SPRINT"
    sprint_button.set_anchors_preset(Control.PRESET_BOTTOM_RIGHT)
    sprint_button.position = Vector2(-270, -78)
    sprint_button.size = Vector2(102, 44)
    sprint_button.button_down.connect(func(): Input.action_press("sprint"))
    sprint_button.button_up.connect(func(): Input.action_release("sprint"))
    pad.add_child(sprint_button)
    mobile_buttons.append(fire)
    mobile_buttons.append(sprint_button)

func _show_briefing() -> void:
    intro_layer.visible = false
    menu.visible = true
    player.locked = true

func _start_mission(callsign: String, bot_one: String = "ECHO", bot_two: String = "MICAH") -> void:
    if callsign.strip_edges() == "":
        callsign = "OPERATOR"
    mission_started = true
    mission_complete = false
    menu.visible = false
    intro_layer.visible = false
    player.locked = false
    var clean_callsign := callsign.strip_edges().substr(0, 18).to_upper()
    player.set_meta("callsign", clean_callsign)
    title_label.text = "WAR PRIME  /  " + clean_callsign
    player_name_tag.text = clean_callsign
    _rename_squadmate(0, bot_one)
    _rename_squadmate(1, bot_two)
    if not OS.has_feature("mobile"):
        Input.mouse_mode = Input.MOUSE_MODE_CAPTURED
    _refresh_objective()

func _rename_squadmate(index: int, new_name: String) -> void:
    if index < 0 or index >= squadmates.size():
        return
    var clean_name := new_name.strip_edges().substr(0, 18).to_upper()
    if clean_name.is_empty():
        clean_name = "SQUAD " + str(index + 1)
    squad_names[index] = clean_name
    var tag := squadmates[index].get_node_or_null("CallsignTag") as Label3D
    if tag != null:
        tag.text = clean_name

func _refresh_objective() -> void:
    if mission_complete:
        objective_label.text = "MISSION COMPLETE  •  EXTRACTION SECURED"
    elif enemies_left > 0:
        objective_label.text = "ELIMINATE HOSTILES  •  " + str(enemies_left) + " REMAINING"
    else:
        objective_label.text = "REACH THE EXTRACTION MARKER"
    status_label.text = "HOSTILES  " + str(enemies_left) + "  /  EXTRACTION  " + str(int(player.global_position.distance_to(Vector3(0, 0, -63)))) + " m"
    health_label.text = "VITALS  " + str(int(player_health))

func _process(delta: float) -> void:
    fire_cooldown = maxf(0.0, fire_cooldown - delta)
    _update_squad_follow(delta)
    if mission_started and not mission_complete:
        if Input.is_action_pressed("fire") and fire_cooldown <= 0.0:
            _fire_weapon()
            fire_cooldown = 0.22
        _refresh_objective()
    if hit_flash.color.a > 0.0:
        hit_flash.color.a = move_toward(hit_flash.color.a, 0.0, delta * 1.3)

func _fire_weapon() -> void:
    if camera == null:
        return
    var from := camera.global_position
    var to := from + -camera.global_transform.basis.z * 100.0
    var query := PhysicsRayQueryParameters3D.create(from, to)
    query.exclude = [player.get_rid()]
    var result := get_world_3d().direct_space_state.intersect_ray(query)
    if result.is_empty():
        return
    var target: Object = result.get("collider")
    if target != null and target.has_method("take_hit"):
        target.take_hit(50.0)
        _show_hit_marker()

func _show_hit_marker() -> void:
    var root := hud.get_child(0)
    var marker := _label("×", 24, Color("f4d9a5"), Vector2(628, 329), Vector2(24, 28), root)
    marker.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
    get_tree().create_timer(0.22).timeout.connect(func(): if is_instance_valid(marker): marker.queue_free())

func _on_enemy_removed() -> void:
    if not mission_started:
        return
    enemies_left = maxi(0, enemies_left - 1)
    _refresh_objective()

func _on_extraction_entered(body: Node3D) -> void:
    if body == player and mission_started and enemies_left == 0:
        mission_complete = true
        player.locked = true
        _refresh_objective()
        status_label.text = "EXTRACTION CONFIRMED  /  WAR PRIME"
        Input.mouse_mode = Input.MOUSE_MODE_VISIBLE

func _unhandled_input(event: InputEvent) -> void:
    var viewport_size := get_viewport().get_visible_rect().size
    if event is InputEventScreenTouch:
        if event.pressed and event.position.x > viewport_size.x * 0.40 and event.position.y < viewport_size.y * 0.78 and mission_started and not player.locked:
            touch_look = true
            look_touch_index = event.index
            last_touch_pos = event.position
        elif not event.pressed and event.index == look_touch_index:
            touch_look = false
            look_touch_index = -1
    elif event is InputEventScreenDrag and touch_look and event.index == look_touch_index and mission_started and not player.locked:
        var delta_touch: Vector2 = event.position - last_touch_pos
        last_touch_pos = event.position
        _apply_look(delta_touch)
    if event is InputEventMouseMotion and mission_started and not player.locked:
        _apply_look(event.relative)
    elif event is InputEventMouseButton and event.button_index == MOUSE_BUTTON_LEFT and event.pressed and mission_started:
        if not OS.has_feature("mobile"):
            Input.mouse_mode = Input.MOUSE_MODE_CAPTURED
    elif event is InputEventKey and event.pressed and event.keycode == KEY_ESCAPE:
        if mission_started and not mission_complete:
            Input.mouse_mode = Input.MOUSE_MODE_VISIBLE

func _apply_look(delta_look: Vector2) -> void:
    if player == null:
        return
    player.rotate_y(-delta_look.x * 0.0025)
    var pivot: Node3D = player.get_meta("camera_pivot")
    pivot.rotation.x = clampf(pivot.rotation.x - delta_look.y * 0.0018, -0.38, 0.24)
