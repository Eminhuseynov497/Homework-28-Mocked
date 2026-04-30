module.exports = {
    moduleNameMapper: {
        '^lightning/card$': '<rootDir>/test/jest-mocks/lightning/card.js'
    },
    testPathIgnorePatterns: ['<rootDir>/.localdevserver']
};