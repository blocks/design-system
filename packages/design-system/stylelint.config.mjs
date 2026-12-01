/**
 * Every style value in the package comes from a --ds-* token. See
 * stylelint/no-raw-values.js (from johno/june@d22e27b3) for what counts as a
 * raw value. Generated token and media files define the values themselves.
 */

/** @type {import("stylelint").Config} */
export default {
  plugins: ["./stylelint/no-raw-values.js"],
  ignoreFiles: ["src/generated/tokens.css", "src/generated/media.css", "src/generated/geist.css"],
  rules: {
    "ds/no-raw-values": true,
  },
};
