// Smoke test of the built `index.js` against the real
// fork-ts-checker-webpack-plugin, run in plain node as a consumer would load it.
// Requires `npm run build` to have been run first.
const assert = require('node:assert');
const webpack = require('webpack');
const ForkTsCheckerWebpackPlugin = require('fork-ts-checker-webpack-plugin');
const ForkTsCheckerNotifierWebpackPlugin = require('./index.js');

const tapName = 'fork-ts-checker-notifier-webpack-plugin';

const compiler = webpack({
  entry: './index.js',
  plugins: [
    new ForkTsCheckerWebpackPlugin(),
    new ForkTsCheckerNotifierWebpackPlugin(),
  ],
});

const { issues } = ForkTsCheckerWebpackPlugin.getCompilerHooks(compiler);

assert.ok(
  issues.taps.some((tap) => tap.name === tapName),
  `expected "${tapName}" to be tapped on the issues hook`,
);

console.log(`smoke test passed: "${tapName}" is tapped on the issues hook`);

compiler.close(() => undefined);
