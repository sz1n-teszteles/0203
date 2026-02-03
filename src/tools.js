//tools.js

function calcSurface(radius, height) {
    if (radius <= 0) {
        throw new Error('Hiba! a sugár értéke 0 vagy kisebb')
    }
    if (height <= 0) {
        throw new Error('Hiba! A magasság értéke 0 vagy kisebb!')
    }
    let surface =
        2 * Math.PI * Math.pow(radius, 2) +
        2 * Math.PI * radius * height;
    return surface;
}

function isGoodInput(input) {
    let inputStr = String(input);
    if(inputStr.match(/^[0-9.]+$/)) {
        return true;
    }else {
        return false;
    }
}

export {calcSurface, isGoodInput}