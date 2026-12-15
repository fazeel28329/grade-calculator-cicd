
const test = require("node:test");
const assert = require("node:assert/strict");
const { getGrade } = require("./script.js");

test("Grade A+ for 95 marks", () => {
    assert.equal(getGrade(95), "A+");
});

test("Grade A for 85 marks", () => {
    assert.equal(getGrade(85), "A");
});

test("Grade B for 75 marks", () => {
    assert.equal(getGrade(75), "B");
});

test("Grade C for 65 marks", () => {
    assert.equal(getGrade(65), "C");
});

test("Grade D for 55 marks", () => {
    assert.equal(getGrade(55), "D");
});

test("Grade F for 40 marks", () => {
    assert.equal(getGrade(40), "F");
});

test("Maximum marks boundary", () => {
    assert.equal(getGrade(100), "A+");
});

test("Minimum marks boundary", () => {
    assert.equal(getGrade(0), "F");
});

test("Passing marks boundary", () => {
    assert.equal(getGrade(50), "D");
});

test("Failing marks boundary", () => {
    assert.equal(getGrade(49), "F");
});
