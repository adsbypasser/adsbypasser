/**
 * @domain goonbox.cr
 */
_.register({
  rule: {
    host: /^goonbox\.cr$/,
  },
  async ready() {
    await _.wait(300);
    const a = $(".btn-primary");
    await $.openLink(a.href);
  },
});
