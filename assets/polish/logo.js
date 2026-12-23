/* The logo, and the loading picture made from it: lights circle the logo, behind it and in front of it. No bar, no words. */
(function (w) {
  "use strict";
  /* The mark: two Scratch blocks snap into an S under the graduation cap, in GradeNext purple and pink. */
  w.GN_LOGO = function (id) {
    return '<svg class="gn-mark" viewBox="0 0 72 76" aria-hidden="true"><defs>' +
      '<linearGradient id="' + id + 'a" x1="8" y1="18" x2="52" y2="54" gradientUnits="userSpaceOnUse"><stop stop-color="#FF8AC9"/><stop offset=".55" stop-color="#F5007E"/><stop offset="1" stop-color="#C4006B"/></linearGradient>' +
      '<linearGradient id="' + id + 'b" x1="20" y1="42" x2="60" y2="76" gradientUnits="userSpaceOnUse"><stop stop-color="#A78BFF"/><stop offset=".55" stop-color="#7F5DF9"/><stop offset="1" stop-color="#5B34D6"/></linearGradient>' +
      '<linearGradient id="' + id + 'c" x1="6" y1="2" x2="66" y2="30" gradientUnits="userSpaceOnUse"><stop stop-color="#A169B7"/><stop offset="1" stop-color="#5A2F6B"/></linearGradient></defs>' +
      '<g class="b1"><path d="M22 20H50a4 4 0 0 1 4 4v6a3 3 0 0 1-3 3H28.500a3.500 3.500 0 0 0 0 7H31v3.200c0 1 .8 1.600 1.700 1.300a4.600 4.600 0 1 1 0 6.200c-.9-.4-1.700.2-1.700 1.200V54h-5A17 17 0 0 1 22 20z" fill="url(#' + id + 'a)"/></g><g class="b2"><path d="M34 54v-1c4 2.800 10-.2 10-5.200S38.200 40.500 34 42.600V40h12a17 17 0 0 1 4 34H16a4 4 0 0 1-4-4v-5a4 4 0 0 1 4-4h27.500a3.500 3.500 0 0 0 0-7z" fill="url(#' + id + 'b)"/></g>' +
      '<g class="b0"><path d="M33.600 1.500a6 6 0 0 1 4.800 0L67 13.300a3 3 0 0 1 0 5.500L38.400 30.600a6 6 0 0 1-4.800 0L5 18.800a3 3 0 0 1 0-5.500z" fill="url(#' + id + 'c)" class="cap"/></g>' +
      '<g class="tas"><path d="M36 16l27.500 5v14" fill="none" stroke="#FBBF24" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/><path d="M63.500 34l-4 11h8z" fill="#FBBF24" stroke="#FBBF24" stroke-width="2" stroke-linejoin="round"/></g></svg>';
  };
  function orbit(front) {
    var o = '<svg class="orbit ' + (front ? "front" : "back") + '" viewBox="-130 -60 260 120" aria-hidden="true"><path d="M-110 0A110 34 0 0 ' + (front ? 0 : 1) + ' 110 0" fill="none" stroke="#A78BFF" stroke-opacity=".22" stroke-width="1.6"/>', D = 3.4;
    ["#F5007E", "#7F5DF9", "#FBBF24"].forEach(function (c, i) {
      for (var t = 0; t < 7; t++) { // a light and its fading tail
        var at = "-" + (D - (t * 0.055 - i * D / 3 + D) % D).toFixed(3) + "s", big = (1 - t / 8);
        o += '<circle fill="' + c + '" fill-opacity="' + (t ? 0.5 * big : 1).toFixed(2) + '" r="0"><animateMotion dur="' + D + 's" begin="' + at + '" repeatCount="indefinite" path="M-110 0A110 34 0 0 0 110 0A110 34 0 0 0 -110 0"/>' +
          '<animate attributeName="r" dur="' + D + 's" begin="' + at + '" repeatCount="indefinite" values="' + (front ? [5, 8, 5, 0, 0] : [0, 0, 5, 3, 5]).map(function (n) { return (n * big).toFixed(2); }).join(";") + '" keyTimes="' + (front ? "0;.25;.5;.501;1" : "0;.499;.5;.75;1") + '"/></circle>';
      }
    });
    return o + "</svg>";
  }
  w.GN_LOADING = function (id) { return '<div class="ld">' + orbit(false) + w.GN_LOGO(id) + orbit(true) + "</div>"; };
})(window);
