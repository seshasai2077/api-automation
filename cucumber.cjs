module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: ['test/features/step_definitions/**/*.ts'],
    paths: ['test/features/**/*.feature'],
    format: ['progress']
  }
};
