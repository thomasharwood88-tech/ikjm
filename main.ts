controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.vy = -100
    pause(500)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.vx = -75
})
controller.right.onEvent(ControllerButtonEvent.Released, function () {
    mySprite.vx = 0
})
controller.left.onEvent(ControllerButtonEvent.Released, function () {
    mySprite.vx = 0
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.vx = 75
})
let mySprite: Sprite = null
mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . b 5 5 b . . . 
    . . . . . . b b b b b b . . . . 
    . . . . . b b 5 5 5 5 5 b . . . 
    . b b b b b 5 5 5 5 5 5 5 b . . 
    . b d 5 b 5 5 5 5 5 5 5 5 b . . 
    . . b 5 5 b 5 d 1 f 5 d 4 f . . 
    . . b d 5 5 b 1 f f 5 4 4 c . . 
    b b d b 5 5 5 d f b 4 4 4 4 b . 
    b d d c d 5 5 b 5 4 4 4 4 4 4 b 
    c d d d c c b 5 5 5 5 5 5 5 b . 
    c b d d d d d 5 5 5 5 5 5 5 b . 
    . c d d d d d d 5 5 5 5 5 d b . 
    . . c b d d d d d 5 5 5 b b . . 
    . . . c c c c c c c c b b . . . 
    `, SpriteKind.Player)
scene.cameraFollowSprite(mySprite)
tiles.setCurrentTilemap(tilemap`level2`)
mySprite.ay = 200
mySprite.fx = 10
