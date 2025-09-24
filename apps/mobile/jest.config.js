module.exports = {
  preset: "jest-expo",
  testPathIgnorePatterns: ["/node_modules/"],
  transformIgnorePatterns: ["node_modules/(?!(react-native|@react-native|@react-navigation)/)"]
};
