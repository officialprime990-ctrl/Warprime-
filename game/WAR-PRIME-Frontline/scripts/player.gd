extends CharacterBody3D

@export var walk_speed := 5.6
@export var sprint_speed := 8.8
@export var acceleration := 18.0
var gravity := 18.0
var locked := false

func _physics_process(delta: float) -> void:
    if locked:
        velocity = Vector3.ZERO
        return
    var input_vec := Input.get_vector("move_left", "move_right", "move_forward", "move_back")
    var forward := -global_transform.basis.z
    var right := global_transform.basis.x
    var wish := (right * input_vec.x + forward * input_vec.y).normalized()
    var target_speed := sprint_speed if Input.is_action_pressed("sprint") else walk_speed
    velocity.x = move_toward(velocity.x, wish.x * target_speed, acceleration * delta)
    velocity.z = move_toward(velocity.z, wish.z * target_speed, acceleration * delta)
    if not is_on_floor():
        velocity.y -= gravity * delta
    else:
        velocity.y = -0.2
    move_and_slide()
