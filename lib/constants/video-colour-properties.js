// optional colour information parsed from the SPS VUI parameters, see
// lib/codecs/h264.js. These are kept out of the video properties as
// they are not signalled on every stream
var VIDEO_COLOUR_PROPERTIES = [
  'videoFullRangeFlag',
  'colourPrimaries',
  'transferCharacteristics',
  'matrixCoefficients'
];

module.exports = VIDEO_COLOUR_PROPERTIES;
