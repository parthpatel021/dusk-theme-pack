// Keep the stored "grey" key so existing users automatically get Chrome Dark.
const defaults = {presentation:'legacy', document:'grey', spreadsheets:'grey'};
const modes = ['legacy','grey','dark'];
function appFor(url) {
  return url?.match(/^https:\/\/docs\.google\.com\/(presentation|document|spreadsheets)\//)?.[1];
}
