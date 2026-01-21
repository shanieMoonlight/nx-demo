module.exports = {
  displayName: 'shortcuts-plugin',
  preset: '../../jest.preset.js',
  testEnvironment: 'node',
  transform: {
    '^.+\\.[tj]s$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.spec.json' }],
  },
  moduleFileExtensions: ['ts', 'js', 'html'],
  testPathIgnorePatterns: ['<rootDir>/src/generators/.*/files/'],
  coverageDirectory: '../../coverage/tools/shortcuts-plugin',
};
