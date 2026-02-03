import { calcSurface } from "../src/tools.js";
import assert from 'assert'

describe('Felszin szamitas', () => {
    it('30,35 bemenetre 12252.2', () => {
        const expected = 12252.211349000194
        const actual = calcSurface(30,35)
        assert.equal(actual, expected)
    })

    it('150, 20 bemenetre 160221.2', () => {
        const expected = 160221.22533307946
        const actual = calcSurface(150,20)
        assert.equal(actual, expected)
    })

    it('0, 20 bemenetre hiba', () => {
        assert.throws(() => {
            calcSurface(0,20)
        })
    })
    
    it('150, 0 bemenetre hiba', () => {
        assert.throws(() => {
            calcSurface(150,0)
        })
})
})
