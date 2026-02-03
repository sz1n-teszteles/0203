//tools.js

function calcSurface(radius, height) {
    
    if (height <= 0 || radius <= 0) {
        throw new Error('Hiba! Az érték 0 vagy kisebb!')
    }
    else if (radius > 10000000 || height > 10000000) {
        throw new Error('Hiba! Az érték túl nagy!')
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