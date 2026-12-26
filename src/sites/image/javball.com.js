/**
 * @domain 2minx.com
 * @domain 3sporn.com
 * @domain african18.com
 * @domain ai18.pics
 * @domain aixxx.vip
 * @domain american18.vip
 * @domain anime-jav.vip
 * @domain bbcuck.com
 * @domain brazilian18.com
 * @domain british18.com
 * @domain chinese-pics.vip
 * @domain cn-av.vip
 * @domain cn1min.com
 * @domain cnpics.org
 * @domain cnxxx.org
 * @domain colombian18.com
 * @domain cosplaytele.vip
 * @domain cowgirl18.vip
 * @domain cumshotvid.vip
 * @domain cute-porn.com
 * @domain fc2ppv.me
 * @domain fc2ppv.stream
 * @domain fc2ppv.vip
 * @domain french18.com
 * @domain german18.com
 * @domain giantxporn.com
 * @domain girlxxx.vip
 * @domain hentai-manga.org
 * @domain hentai4f.com
 * @domain hentaishine.com
 * @domain homexxx.vip
 * @domain housewife.homes
 * @domain indianx.vip
 * @domain italian18.com
 * @domain jav1min.com
 * @domain javball.com
 * @domain javbee.co
 * @domain javtele.net
 * @domain javtele.org
 * @domain kr-av.com
 * @domain kr1min.com
 * @domain misa.homes
 * @domain myfirsttime.vip
 * @domain nudestreet.vip
 * @domain old-young.vip
 * @domain pig69.vip
 * @domain porn-pig.com
 * @domain ria-kurumi.vip
 * @domain russian18.vip
 * @domain s-porn.com
 * @domain sht-link.com
 * @domain spanish18.vip
 * @domain stits.vip
 * @domain thaiav.org
 * @domain tight-pussy.com
 * @domain xvintage.org
 * @domain xxpics.org
 * @domain xxxfans.org
 */
_.register({
  rule: [
    "https://2minx.com/upload/en/*",
    "https://3sporn.com/s/en/*",
    "https://african18.com/a/en/*",
    "https://ai18.pics/upload/en/*",
    "https://aixxx.vip/upload/en/*",
    "https://american18.vip/a/en/*",
    "https://anime-jav.vip/upload/en/*",
    "https://bbcuck.com/upload/en/*",
    "https://brazilian18.com/b/en/*",
    "https://british18.com/b/en/*",
    "https://chinese-pics.vip/upload/en/*",
    "https://cn-av.vip/upload/en/*",
    "https://cn1min.com/upload/en/*",
    "https://cnpics.org/upload/en/*",
    "https://cnxxx.org/upload/en/*",
    "https://colombian18.com/c/en/*",
    "https://cosplaytele.vip/upload/en/*",
    "https://cowgirl18.vip/c/en/*",
    "https://cumshotvid.vip/c/en/*",
    "https://cute-porn.com/c/en/*",
    "https://fc2ppv.me/upload/en/*",
    "https://fc2ppv.stream/upload/en/*",
    "https://fc2ppv.vip/upload/en/*",
    "https://french18.com/f/en/*",
    "https://german18.com/g/en/*",
    "https://giantxporn.com/g/en/*",
    "https://girlxxx.vip/upload/en/*",
    "https://hentai-manga.org/upload/en/*",
    "https://hentai4f.com/upload/en/*",
    "https://hentaishine.com/upload/en/*",
    "https://homexxx.vip/upload/en/*",
    "https://housewife.homes/h/en/*",
    "https://indianx.vip/i/en/*",
    "https://italian18.com/i/en/*",
    "https://jav1min.com/upload/en/*",
    "https://javball.com/upload/en/*",
    "https://javbee.co/upload/en/*",
    "https://javtele.net/upload/en/*",
    "https://javtele.org/upload/en/*",
    "https://kr-av.com/upload/en/*",
    "https://kr1min.com/upload/en/*",
    "https://misa.homes/upload/en/*",
    "https://myfirsttime.vip/m/en/*",
    "https://nudestreet.vip/img/en/*",
    "https://old-young.vip/upload/en/*",
    "https://pig69.vip/upload/en/*",
    "https://porn-pig.com/upload/en/*",
    "https://ria-kurumi.vip/upload/en/*",
    "https://russian18.vip/upload/en/*",
    "https://s-porn.com/upload/en/*",
    "https://sht-link.com/upload/en/*",
    "https://spanish18.vip/s/en/*",
    "https://stits.vip/s/en/*",
    "https://thaiav.org/upload/en/*",
    "https://tight-pussy.com/t/en/*",
    "https://xvintage.org/x/en/*",
    "https://xxpics.org/upload/en/*",
    "https://xxxfans.org/upload/en/*",
  ],
  async ready() {
    const m = $('meta[property="og:image"]');
    await $.openImage(m.content);
  },
});
