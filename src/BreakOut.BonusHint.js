/**
 * Floating text that shows bonus effect name when collected
 * @constructor
 */
BreakOut.BonusHint = function (settings) {

    BreakOut.Text.call(this, settings);

    this.name = 'bonus-hint';
    this.text = '';
    this.team = 'A';
    this.timer = 0;
    this.maxTimer = 90;

    this.font = 'bold 26px Arial';
    this.fill = '#ffffff';
    this.align = 'center';
    this.stroke = '#000000';
    this.strokeThickness = 4;

};

BreakOut.BonusHint.prototype = Object.create(BreakOut.Text.prototype);

BreakOut.BonusHint.prototype.update = function (time) {

    if (!BreakOut.Text.prototype.update.call(this, time)) {
        return false;
    }
    this.timer++;
    if (this.timer > this.maxTimer - 20) {
        this.object.alpha = (this.maxTimer - this.timer) / 20;
    }
    this.object.position.y -= 0.5;
    if (this.timer >= this.maxTimer) {
        this.object.visible = false;
        this.timer = 0;
        this.object.alpha = 1;
    }

    return true;
};
