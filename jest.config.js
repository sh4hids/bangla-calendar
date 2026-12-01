export default {
  verbose: true,
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: { types: ['jest'] } }],
  },
};
