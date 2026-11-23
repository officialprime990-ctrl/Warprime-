extends StaticBody3D

signal eliminated(unit: Node3D)
var health := 100.0
var display_name := "HOSTILE"
var active := true
var alert_time := 0.0
var body_mat: StandardMaterial3D

func _process(delta: float) -> void:
    if not active:
        return
    alert_time += delta
    # A small alert motion makes the hostiles feel alive without claiming full AI.
    rotation.y += sin(alert_time * 0.65) * delta * 0.07

func take_hit(amount: float) -> void:
    if not active:
        return
    health -= amount
    if health <= 0.0:
        active = false
        queue_free()
        eliminated.emit(self)
