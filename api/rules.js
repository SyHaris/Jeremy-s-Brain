const { RULES, LOVED, PAGE_TYPES } = require("../lib/rules");
const { send } = require("../lib/http");

module.exports = (req, res) => {
  send(res, 200, {
    rules: RULES,
    loved: LOVED,
    pageTypes: PAGE_TYPES,
    needCode: Boolean(process.env.ACCESS_CODE),
    figma: Boolean(process.env.FIGMA_TOKEN)
  });
};
