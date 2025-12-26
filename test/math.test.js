const { expect } = require("chai");
const { sum, divide } = require("../src/math");

describe("math", () => {
  describe("sum()", () => {
    it("iki sayıyı toplar", () => {
      expect(sum(2, 3)).to.equal(5);
    });

    it("number değilse TypeError fırlatır", () => {
      expect(() => sum("2", 3)).to.throw(TypeError, "sum() expects numbers");
    });
  });

  describe("divide()", () => {
    it("iki sayıyı böler", () => {
      expect(divide(10, 2)).to.equal(5);
    });

    it("0'a bölmede hata fırlatır", () => {
      expect(() => divide(10, 0)).to.throw(Error, "Division by zero");
    });

    it("number değilse TypeError fırlatır", () => {
      expect(() => divide("10", 2)).to.throw(TypeError, "divide() expects numbers");
    });
  });
});
