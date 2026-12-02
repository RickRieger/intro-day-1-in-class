// Extra tests added in 2026. The original tests in test.js only ever
// pass [1, 2, 3], so functions that ignored their input, or only looked
// at the first three numbers, still passed.

describe("2026: functions use the array they're given", function () {
  it("returnFirstIndex returns the first item of any array", function () {
    expect(returnFirstIndex([7, 8, 9])).to.equal(7);
  });

  it("arraySum adds every number, not just the first three", function () {
    expect(arraySum([1, 2, 3, 4])).to.equal(10);
    expect(arraySum([5])).to.equal(5);
  });

  it("multiplicationArray multiplies every number", function () {
    expect(multiplicationArray([1, 2, 3, 4])).to.equal(24);
    expect(multiplicationArray([5])).to.equal(5);
  });

  it("divisionArray divides by every number after the first, rounded to 3 places", function () {
    expect(divisionArray([100, 2, 5, 2])).to.equal(5);
    expect(divisionArray([10, 4])).to.equal(2.5);
  });

  it("arraySubtraction starts at 0 and subtracts every number", function () {
    expect(arraySubtraction([1, 2, 3, 4])).to.equal(-10);
  });

  it("oddArray and evenArray handle negative numbers", function () {
    expect(oddArray([-3, -2, 0, 1])).to.eql([-3, 1]);
    expect(evenArray([-3, -2, 0, 1])).to.eql([-2, 0]);
  });
});
