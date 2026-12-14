/**
 * @domain pipefitter.in
 * @domain vplink.in
 */
(() => {
  const isHttpLink = (link) => {
    if (!link) {
      return false;
    }
    const rawHref = link.getAttribute("href") || "";
    return (
      !rawHref.startsWith("#") &&
      !/^javascript:/i.test(rawHref) &&
      /^https?:\/\//i.test(link.href)
    );
  };

  _.register({
    rule: {
      host: /^(www\.)?pipefitter\.in$/,
    },
    async ready() {
      const stepOneLink = $.$("#tp-snp2")?.closest("a");
      if (isHttpLink(stepOneLink)) {
        await _.wait(6000);
        await $.openLink(stepOneLink.href);
        return;
      }

      const stepTwoLink = $.$("#btn1");
      if ($.$("#btn7") && isHttpLink(stepTwoLink)) {
        await _.wait(6000);
        document.cookie =
          "iotes=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        await $.openLink(stepTwoLink.href);
      }
    },
  });

  _.register({
    rule: {
      host: /^(www\.)?vplink\.in$/,
      path: /^\/[^/]+$/,
    },
    async ready() {
      // AdLinkFly's checkAdsbypasserUser() flags document.title ending with "AdsBypasser" (setting ab=1)
      document.title = document.title.replace(/ - AdsBypasser$/, "");
      if ($.getCookie("ab") === "1") {
        document.cookie = "ab=2; path=/";
      }

      if ($.$("#get-link")) {
        const target = await _.tryEvery(200, () => {
          const link = $.$("#get-link");
          if (
            link &&
            !link.classList.contains("disabled") &&
            isHttpLink(link)
          ) {
            return link.href;
          }
          return _.none;
        });
        await $.openLink(target);
        return;
      }

      const redirectLink = $.$("body > center a[href]");
      if (isHttpLink(redirectLink)) {
        await $.openLink(redirectLink.href);
      }
    },
  });
})();
