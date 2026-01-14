webring = {

  // list of sites in the ring
  sites: [
    "https://astracelestine.nekoweb.org",
    "https://summertime.nekoweb.org",
    "https://missing-love.neocities.org",
    "https://scythe.nekoweb.org/",
    "https://bang1338.nekoweb.org",
    // "https://tsukinio.nekoweb.org/",
    "https://crystalclearcrystalline.neocities.org/",
    "http://heartcity2you.nekoweb.org",
    "https://ultrakill.nekoweb.org",
    "https://zziz.nekoweb.org",
    "https://darkosparko.nekoweb.org",
    "https://skeliana.neocities.org/",
    "https://dynazenta.neocities.org",
    "https://terakun.nekoweb.org",
    "https://natural-stupidity.neocities.org",
    "https://rayncoat.nekoweb.org/",
    "https://cookieface678.neocities.org/",
    "https://slushienova.neocities.org",
    "https://midosuji.neocities.org",
    "https://wriorango.neocities.org",
    "https://siffarooni.neocities.org/",
    "https://amfmradio.nekoweb.org/",
    "https://jbcarreon123.nekoweb.org",
    "https://xylathemoth.neocities.org/",
    "https://bechnokid.neocities.org",
    "https://u-u.boo/",
    "https://bugwatcher.nekoweb.org/",
    "https://seeingstarz.nekoweb.org/",
    "https://futch.nekoweb.org/",
    "https://ridvenge.com/",
    "https://thapat.me",
    "https://xsolimini.fr",
      "https://thoushallkill.neocities.org/",
      "https://dancingpatches.neocities.org/",
      "https://seventy7.neocities.org/",
      "https://coralpedia.neocities.org",
      "https://xsolimini.fr",
      "https://slashdiv.neocities.org",
      "https://stupied.neocities.org/",
      "https://modularity.nekoweb.org",
      "vanillamilkshake.neocities.org",
      "https://phyllantharia.nekoweb.org",
      "https://loserlost.neocities.org/",
      "https://epsy.world"
  ],

  // html inserted as your widget
  // PREV and NEXT get replaced with neighboring site urls
  widgets: {
    default: `
      <div style="display: flex; gap: 8px" id="TRB">
        <a href="PREV" id="prevTRB"><img src="https://astracelestine.nekoweb.org/img/Illustration2.png" style="width: 50px"></a>
        <div id="centerTRB"><a href="https://astracelestine.nekoweb.org/webring/tropical-rice-bowl"><img src="https://file.garden/Z1rkYOKl12fQ7vD8/img/aaaaaa.png" style="width: 180px"></a></div>
        <a href="NEXT" id="nextTRB"><img src="https://astracelestine.nekoweb.org/img/Illustration2.png" style="width: 50px; rotate: 180deg"></a>
      </div>
    `,
    
  },

  // html inserted instead of your widget on sites that aren't in the ring
  error: "<div>This site isn't part of the <a href='https://astracelestine.nekoweb.org/webring/tropical-rice-bowl'>Tropical Rice Bowl webring</a> yet. Remember to clear cache and wait!</div>",

};



// code
webring.index = location.href.startsWith("file://") ? 0 : webring.sites.findIndex(url => location.href.startsWith(url));
if (webring.index === -1) document.currentScript.outerHTML = webring.error;
else {
  let widget = webring.widgets[document.currentScript.dataset.widget] ?? webring.widgets[Object.keys(webring.widgets)[0]];
  widget = widget.replace("PREV", webring.sites.at(webring.index - 1));
  widget = widget.replace("NEXT", webring.sites[(webring.index + 1) % webring.sites.length]);
  document.currentScript.outerHTML = widget;
}
delete webring;