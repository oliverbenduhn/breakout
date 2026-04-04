/**
 * Trail effect for fireball
 * @constructor
 */
BreakOut.BallTrail = function (settings) {

    BreakOut.Element.call(this, settings);

    this.name = 'ball-trail';
    this.targetBall = null;
    this.timer = 0;
    this.maxTimer = 30;
    this.size = 6;

};

BreakOut.BallTrail.prototype = Object.create(BreakOut.Element.prototype);

BreakOut.BallTrail.prototype.init = function (settings) {

    this.object = new PIXI.Graphics();
    this.object.beginFill(0xff4400, 0.6);
    this.object.drawCircle(0, 0, this.size);
    this.object.endFill();
    this.object.visible = false;

};

BreakOut.BallTrail.prototype.update = function (time) {

    if (!BreakOut.Element.prototype.update.call(this, time)) {
        return false;
    }
    this.timer++;
    this.object.alpha = Math.max(0, 1 - this.timer / this.maxTimer);
    this.size *= 0.96;
    this.object.clear();
    this.object.beginFill(0xff4400, this.object.alpha);
    this.object.drawCircle(0, 0, this.size);
    this.object.endFill();
    if (this.timer >= this.maxTimer) {
        this.object.visible = false;
        this.timer = 0;
        this.size = 6;
    }
    return true;
};
