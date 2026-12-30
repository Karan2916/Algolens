const { isDeepStrictEqual } = require("node:util");

function expectedValue(value) {
  try {
    return JSON.parse(value);
  } catch {
    return value.trim();
  }
}

function actualValue(value) {
  return typeof value === "string" ? value.trim() : value;
}

function matchesExpectedOutput(expectedOutput, actualOutput) {
  if (typeof expectedOutput !== "string" || actualOutput === undefined) {
    return null;
  }
  return isDeepStrictEqual(
    expectedValue(expectedOutput),
    actualValue(actualOutput)
  );
}

module.exports = { matchesExpectedOutput };
