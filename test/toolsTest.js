import { calcSurface, isGoodInput } from "../src/tools.js";
import { expect } from "chai";
import assert from "assert";

describe('calcSurface() fuggveny', () => {
    it('30,35 bemenetre 12252.21', () => {
        const actual = calcSurface(30,35)
        const expected = 12252.21
        expect(actual).to.closeTo(expected, 0.1, "Csak 0.1 század eltérés endegett")
    })

    it('122,195 bemenetre 242995.90', () => {
        const actual = calcSurface(122,195)
        expect(actual).to.closeTo(242995.90, 0.1)
    })

    it('1, 35 bemenetre 226.19', () => {
        const actual = calcSurface(1, 35)
        expect(actual).to.equal(226.1946710584651)
    })

    it('30, 1  bemenetre 5843.36', () => {
        const actual = calcSurface(30, 1)
        expect(actual).to.equal(5843.362335677015)
    })


    it('10 000 000, 35 bemenetre 628320729832816.1', () => {
        const actual = calcSurface(10000000, 35)
        expect(actual).to.equal(628320729832816.1)
    })

    it('30, 10 000 000 bemenetre 628320729832816.1', () => {
        const actual = calcSurface(30, 10000000)
        expect(actual).to.equal(1884961247.0206523)
    })

    
})

describe('calcSurface() hibakezeles', () => {
    it('0, 35 bemenetre hiba', () => {
        
        expect(() => {
            calcSurface(0, 35)
        }).to.throw()
    })
    
    it('30, 0 bemenetre hiba', () => {
        expect(() => {
            calcSurface(30, 0)
        }).to.throw()
    })

    it('10 000 001, 35 bemenetre hiba', () => {
        expect(() => {
            calcSurface(10000001, 35)
        }).to.throw()
    })

    it('30, 10 000 001 bemenetre hiba', () => {
        expect(() => {
            calcSurface(30, 10000001)
        }).to.throw()
    })
})

describe('isGoodInpout() fuggveny', () => {
    it('35 bemenetre True', () => {
        expect(isGoodInput(35)).to.equal(true)
    })
    it('30 bemenetre True', () => {
        expect(isGoodInput(30)).to.equal(true)
    })
    it('35 bemenetre True', () => {
        expect(isGoodInput(30.4)).to.equal(true)
    })
})

describe('isGoodInput() hibakezeles', () => {
    it('30a bemenetre false', () => {
        expect(isGoodInput("30a")).to.equal(false)
    })
    it('abc bemenetre false', () => {
        expect(isGoodInput("abc")).to.equal(false)
    })
})