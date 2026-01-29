module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    ['react-native-worklets-core/plugin'],
    'react-native-reanimated/plugin', // This MUST be the last plugin in the list
  ],
};