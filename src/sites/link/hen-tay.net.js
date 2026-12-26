/**
 * @domain hen-tay.net
 * @domain hentai-games.net
 */
_.register({
  rule: {
    host: [/^hen-tay\.net$/, /^hentai-games\.net$/],
    path: /^\/go\//,
  },
  async ready() {
    const h = $("#download_url div a");
    await $.openLink(h.href);
  },
});
