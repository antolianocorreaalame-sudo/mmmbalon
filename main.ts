controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    projectile = sprites.createProjectileFromSprite(img`
        8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 
        5 5 8 8 8 8 8 8 8 8 8 8 8 8 8 8 
        5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 
        5 8 8 8 8 8 8 8 8 8 8 8 8 8 8 5 
        5 5 8 2 2 2 8 2 8 8 2 2 2 2 2 5 
        5 8 8 8 2 8 2 2 2 2 2 8 2 8 8 5 
        5 8 8 8 2 8 2 8 2 2 8 8 2 8 8 5 
        5 8 8 8 2 2 8 8 8 2 8 8 2 8 8 5 
        5 8 8 8 8 8 8 8 8 8 8 8 2 8 8 5 
        5 5 5 5 8 8 5 5 5 5 5 5 5 5 5 5 
        8 5 5 5 5 5 5 8 8 8 8 8 8 8 8 8 
        8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 
        8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 
        8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 
        8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 
        8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 8 
        `, mySprite, 100, 30)
})
info.onScore(100, function () {
    game.gameOver(true)
})
sprites.onOverlap(SpriteKind.Enemy, SpriteKind.Player, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
})
info.onLifeZero(function () {
    sprites.destroy(mySprite)
    game.gameOver(false)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    info.changeScoreBy(100)
})
let projectile: Sprite = null
let mySprite: Sprite = null
effects.starField.startScreenEffect()
mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . 3 . . 
    . . . . . . 8 8 8 . . . . . . . 
    . . . . . . 8 8 8 . . . . . . . 
    . . . . . . 8 8 8 . . . . . . . 
    . . . . . . 8 8 8 . . . . . . . 
    . . . . . 8 8 8 8 8 . . . . . . 
    . . . . 8 8 . . . 8 8 . . . . . 
    . . . 8 8 . . . . . 8 . . . . . 
    . . 8 8 . . . . . 8 8 . . . . . 
    . 8 8 . . . . . . 8 8 . . . . . 
    . 8 . . . . . . . . . 8 . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Player)
controller.moveSprite(mySprite)
info.setLife(45)
info.setScore(0)
scene.setBackgroundColor(9)
mySprite.setPosition(81, 89)
let otherSprite = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . 2 2 2 2 2 2 . . . . . 
    . . . . 2 2 . 2 2 . 2 2 . . . . 
    . . . . 2 . . 2 . 2 . 2 . . . . 
    . . . . 2 2 . . . . 2 2 . . 2 . 
    . . . . . 2 2 2 2 2 2 . . 2 . . 
    . . . . . 2 2 2 2 2 2 . 2 . . . 
    . . . . . 2 2 2 2 2 2 2 2 . . . 
    . . . . . 2 2 2 2 2 . . . . . . 
    . . . . 2 2 2 2 2 2 . . . . . . 
    . . . . . . 2 . . 2 . . . . . . 
    . . . . . . 2 . . 2 . . . . . . 
    . . . . . . 2 . . 2 . . . . . . 
    . . . . . . 2 . . 2 . . . . . . 
    . . . 2 2 2 2 . . 2 2 2 . . . . 
    . . . . . 2 . . . . . 2 . . . . 
    `, SpriteKind.Enemy)
