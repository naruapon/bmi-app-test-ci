export default {
  transform: {
    "^.+\\.jsx?$": "babel-jest",
  },

  collectCoverage: true,
  coverageReporters: ["html", "text", "lcov"],
  coverageDirectory: "coverage",
};
