const returnEmptyString = function () {
  return "";
};

const returnZeroNumber = function () {
  return 0;
};

const returnEmptyArray = function () {
  return [];
};

const returnEmptyObject = function () {
  return {};
};

const returnAbcString = function (value) {
  return "abc123";
};

const returnSumOfTen = function (arg1, arg2) {
  return arg1 + arg2;
};

const subtraction = function (arg1, arg2) {
  return arg1 - arg2;
};

const multiplication = function (arg1, arg2) {
  return arg1 * arg2;
};

const division = function (arg1, arg2) {
  return arg1 / arg2;
};

const returnArray = function (arg1) {
  return arg1;
};

const returnFirstIndex = function (arg1) {
  return arg1[0];
};

const returnSecondIndex = function (arg1) {
  return arg1[1];
};

const returnArrayLength = function (arg1) {
  return arg1.length;
};

const arraySum = function (arg1) {
  let total = 0;
  for (const number of arg1) {
    total += number;
  }
  return total;
};

const arraySubtraction = function (arg1) {
  let result = 0;
  for(const arg of arg1){
    result -= arg;
  }
  return result;
};

const multiplicationArray = function (arg1) {
  let product = 1;
  for (const number of arg1) {
    product *= number;
  }
  return product;
};

// Divide the first number by each of the others in turn, then round to
// three decimal places (toFixed gives a string, so Number turns it back)
const divisionArray = function (arg1) {
  let answer = arg1[0];
  for (const number of arg1.slice(1)) {
    answer /= number;
  }
  return Number(answer.toFixed(3));
};

// % 2 is the remainder after dividing by 2: 0 for even numbers.
// (For negative odd numbers it is -1, so "!== 0" is safer than "=== 1".)
const oddArray = function (arg1) {
  const odds = [];
  for (const number of arg1) {
    if (number % 2 !== 0) {
      odds.push(number);
    }
  }
  return odds;
};

const evenArray = function (arg1) {
  const evens = [];
  for (const number of arg1) {
    if (number % 2 === 0) {
      evens.push(number);
    }
  }
  return evens;
};

const returnFruits = function (arg1) {
  const fruits = [];
  for (const item of arg1) {
    if (item === "apple" || item === "orange") {
      fruits.push(item);
    }
  }
  return fruits;
};
