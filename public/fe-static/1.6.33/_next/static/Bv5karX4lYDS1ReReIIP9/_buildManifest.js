self.__BUILD_MANIFEST = {
  "/_error": [
    "./static/chunks/f284cd6499f101f1.js"
  ],
  "__rewrites": {
    "afterFiles": [
      {
        "source": "/next-api/:path*",
        "destination": "/api/:path*"
      },
      {
        "source": "/quran/revision",
        "destination": "/quran/revision/_"
      },
      {
        "source": "/signup",
        "destination": "/signin?form=signup"
      },
      {
        "source": "/reset-password",
        "destination": "/signin?form=reset-pwd"
      },
      {
        "source": "/search",
        "destination": "/search/quran"
      },
      {
        "source": "/articles/create",
        "destination": "/articles/create?amr_ctr=create"
      },
      {
        "source": "/quran/memorization",
        "destination": "/quran/memorization/_"
      },
      {
        "source": "/quran/tracker",
        "destination": "/quran/tracker/_"
      },
      {
        "source": "/api/props/quran/revision",
        "destination": "/api/props/quran/revision/_"
      },
      {
        "source": "/api/props/quran/memorization",
        "destination": "/api/props/quran/memorization/_"
      },
      {
        "source": "/api/props/quran/tracker",
        "destination": "/api/props/quran/tracker/_"
      },
      {
        "source": "/collections/@:username",
        "destination": "/collections/by/@:username"
      },
      {
        "source": "/abudawood/about/letter",
        "destination": "/hadith/abudawood/about/letter"
      },
      {
        "source": "/bukhari/about",
        "destination": "/hadith/bukhari/about"
      },
      {
        "source": "/muslim/about",
        "destination": "/hadith/muslim/about"
      },
      {
        "source": "/abudawood/about",
        "destination": "/hadith/abudawood/about"
      },
      {
        "source": "/malik/about",
        "destination": "/hadith/malik/about"
      },
      {
        "source": "/adab/about",
        "destination": "/hadith/adab/about"
      },
      {
        "source": "/tirmidhi/about",
        "destination": "/hadith/tirmidhi/about"
      },
      {
        "source": "/ibnmajah/about",
        "destination": "/hadith/ibnmajah/about"
      },
      {
        "source": "/nasai/about",
        "destination": "/hadith/nasai/about"
      },
      {
        "source": "/riyadussaliheen/about",
        "destination": "/hadith/riyadussaliheen/about"
      },
      {
        "source": "/shamail/about",
        "destination": "/hadith/shamail/about"
      },
      {
        "source": "/qudsi/about",
        "destination": "/hadith/qudsi/about"
      },
      {
        "source": "/nawawi/about",
        "destination": "/hadith/nawawi/about"
      },
      {
        "source": "/nasaikubra/about",
        "destination": "/hadith/nasaikubra/about"
      },
      {
        "source": "/bayhaqi/about",
        "destination": "/hadith/bayhaqi/about"
      },
      {
        "source": "/darimi/about",
        "destination": "/hadith/darimi/about"
      },
      {
        "source": "/ibnhibban/about",
        "destination": "/hadith/ibnhibban/about"
      },
      {
        "source": "/ahmad/about",
        "destination": "/hadith/ahmad/about"
      },
      {
        "source": "/hakim/about",
        "destination": "/hadith/hakim/about"
      },
      {
        "source": "/bukhari/edit/h:hadithId",
        "destination": "/hadith/edit?hadithId=:hadithId&amr_c=bukhari"
      },
      {
        "source": "/muslim/edit/h:hadithId",
        "destination": "/hadith/edit?hadithId=:hadithId&amr_c=muslim"
      },
      {
        "source": "/abudawood/edit/h:hadithId",
        "destination": "/hadith/edit?hadithId=:hadithId&amr_c=abudawood"
      },
      {
        "source": "/malik/edit/h:hadithId",
        "destination": "/hadith/edit?hadithId=:hadithId&amr_c=malik"
      },
      {
        "source": "/adab/edit/h:hadithId",
        "destination": "/hadith/edit?hadithId=:hadithId&amr_c=adab"
      },
      {
        "source": "/tirmidhi/edit/h:hadithId",
        "destination": "/hadith/edit?hadithId=:hadithId&amr_c=tirmidhi"
      },
      {
        "source": "/ibnmajah/edit/h:hadithId",
        "destination": "/hadith/edit?hadithId=:hadithId&amr_c=ibnmajah"
      },
      {
        "source": "/nasai/edit/h:hadithId",
        "destination": "/hadith/edit?hadithId=:hadithId&amr_c=nasai"
      },
      {
        "source": "/riyadussaliheen/edit/h:hadithId",
        "destination": "/hadith/edit?hadithId=:hadithId&amr_c=riyadussaliheen"
      },
      {
        "source": "/shamail/edit/h:hadithId",
        "destination": "/hadith/edit?hadithId=:hadithId&amr_c=shamail"
      },
      {
        "source": "/qudsi/edit/h:hadithId",
        "destination": "/hadith/edit?hadithId=:hadithId&amr_c=qudsi"
      },
      {
        "source": "/nawawi/edit/h:hadithId",
        "destination": "/hadith/edit?hadithId=:hadithId&amr_c=nawawi"
      },
      {
        "source": "/nasaikubra/edit/h:hadithId",
        "destination": "/hadith/edit?hadithId=:hadithId&amr_c=nasaikubra"
      },
      {
        "source": "/bayhaqi/edit/h:hadithId",
        "destination": "/hadith/edit?hadithId=:hadithId&amr_c=bayhaqi"
      },
      {
        "source": "/darimi/edit/h:hadithId",
        "destination": "/hadith/edit?hadithId=:hadithId&amr_c=darimi"
      },
      {
        "source": "/ibnhibban/edit/h:hadithId",
        "destination": "/hadith/edit?hadithId=:hadithId&amr_c=ibnhibban"
      },
      {
        "source": "/ahmad/edit/h:hadithId",
        "destination": "/hadith/edit?hadithId=:hadithId&amr_c=ahmad"
      },
      {
        "source": "/hakim/edit/h:hadithId",
        "destination": "/hadith/edit?hadithId=:hadithId&amr_c=hakim"
      },
      {
        "source": "/qudsi",
        "destination": "/hadith/qudsi/view"
      },
      {
        "source": "/nawawi",
        "destination": "/hadith/nawawi/view"
      },
      {
        "source": "/bukhari",
        "destination": "/hadith/bukhari"
      },
      {
        "source": "/muslim",
        "destination": "/hadith/muslim"
      },
      {
        "source": "/abudawood",
        "destination": "/hadith/abudawood"
      },
      {
        "source": "/malik",
        "destination": "/hadith/malik"
      },
      {
        "source": "/adab",
        "destination": "/hadith/adab"
      },
      {
        "source": "/tirmidhi",
        "destination": "/hadith/tirmidhi"
      },
      {
        "source": "/ibnmajah",
        "destination": "/hadith/ibnmajah"
      },
      {
        "source": "/nasai",
        "destination": "/hadith/nasai"
      },
      {
        "source": "/riyadussaliheen",
        "destination": "/hadith/riyadussaliheen"
      },
      {
        "source": "/shamail",
        "destination": "/hadith/shamail"
      },
      {
        "source": "/qudsi",
        "destination": "/hadith/qudsi"
      },
      {
        "source": "/nawawi",
        "destination": "/hadith/nawawi"
      },
      {
        "source": "/nasaikubra",
        "destination": "/hadith/nasaikubra"
      },
      {
        "source": "/bayhaqi",
        "destination": "/hadith/bayhaqi"
      },
      {
        "source": "/darimi",
        "destination": "/hadith/darimi"
      },
      {
        "source": "/ibnhibban",
        "destination": "/hadith/ibnhibban"
      },
      {
        "source": "/ahmad",
        "destination": "/hadith/ahmad"
      },
      {
        "source": "/hakim",
        "destination": "/hadith/hakim"
      },
      {
        "source": "/bukhari:amr_r",
        "destination": "/hadith/bukhari/view?amr_r=:amr_r"
      },
      {
        "source": "/muslim:amr_r",
        "destination": "/hadith/muslim/view?amr_r=:amr_r"
      },
      {
        "source": "/abudawood:amr_r",
        "destination": "/hadith/abudawood/view?amr_r=:amr_r"
      },
      {
        "source": "/malik:amr_r",
        "destination": "/hadith/malik/view?amr_r=:amr_r"
      },
      {
        "source": "/adab:amr_r",
        "destination": "/hadith/adab/view?amr_r=:amr_r"
      },
      {
        "source": "/tirmidhi:amr_r",
        "destination": "/hadith/tirmidhi/view?amr_r=:amr_r"
      },
      {
        "source": "/ibnmajah:amr_r",
        "destination": "/hadith/ibnmajah/view?amr_r=:amr_r"
      },
      {
        "source": "/riyadussaliheen:amr_r",
        "destination": "/hadith/riyadussaliheen/view?amr_r=:amr_r"
      },
      {
        "source": "/shamail:amr_r",
        "destination": "/hadith/shamail/view?amr_r=:amr_r"
      },
      {
        "source": "/qudsi:amr_r",
        "destination": "/hadith/qudsi/view?amr_r=:amr_r"
      },
      {
        "source": "/nawawi:amr_r",
        "destination": "/hadith/nawawi/view?amr_r=:amr_r"
      },
      {
        "source": "/nasaikubra:amr_r",
        "destination": "/hadith/nasaikubra/view?amr_r=:amr_r"
      },
      {
        "source": "/nasai:amr_r",
        "destination": "/hadith/nasai/view?amr_r=:amr_r"
      },
      {
        "source": "/bayhaqi:amr_r",
        "destination": "/hadith/bayhaqi/view?amr_r=:amr_r"
      },
      {
        "source": "/darimi:amr_r",
        "destination": "/hadith/darimi/view?amr_r=:amr_r"
      },
      {
        "source": "/ibnhibban:amr_r",
        "destination": "/hadith/ibnhibban/view?amr_r=:amr_r"
      },
      {
        "source": "/ahmad:amr_r",
        "destination": "/hadith/ahmad/view?amr_r=:amr_r"
      },
      {
        "source": "/hakim:amr_r",
        "destination": "/hadith/hakim/view?amr_r=:amr_r"
      },
      {
        "source": "/bukhari/:amr_b/ch-:amr_ch",
        "destination": "/hadith/bukhari/view?amr_b=:amr_b&amr_ch=:amr_ch"
      },
      {
        "source": "/muslim/:amr_b/ch-:amr_ch",
        "destination": "/hadith/muslim/view?amr_b=:amr_b&amr_ch=:amr_ch"
      },
      {
        "source": "/abudawood/:amr_b/ch-:amr_ch",
        "destination": "/hadith/abudawood/view?amr_b=:amr_b&amr_ch=:amr_ch"
      },
      {
        "source": "/malik/:amr_b/ch-:amr_ch",
        "destination": "/hadith/malik/view?amr_b=:amr_b&amr_ch=:amr_ch"
      },
      {
        "source": "/adab/:amr_b/ch-:amr_ch",
        "destination": "/hadith/adab/view?amr_b=:amr_b&amr_ch=:amr_ch"
      },
      {
        "source": "/tirmidhi/:amr_b/ch-:amr_ch",
        "destination": "/hadith/tirmidhi/view?amr_b=:amr_b&amr_ch=:amr_ch"
      },
      {
        "source": "/ibnmajah/:amr_b/ch-:amr_ch",
        "destination": "/hadith/ibnmajah/view?amr_b=:amr_b&amr_ch=:amr_ch"
      },
      {
        "source": "/nasai/:amr_b/ch-:amr_ch",
        "destination": "/hadith/nasai/view?amr_b=:amr_b&amr_ch=:amr_ch"
      },
      {
        "source": "/riyadussaliheen/:amr_b/ch-:amr_ch",
        "destination": "/hadith/riyadussaliheen/view?amr_b=:amr_b&amr_ch=:amr_ch"
      },
      {
        "source": "/shamail/:amr_b/ch-:amr_ch",
        "destination": "/hadith/shamail/view?amr_b=:amr_b&amr_ch=:amr_ch"
      },
      {
        "source": "/nasaikubra/:amr_b/ch-:amr_ch",
        "destination": "/hadith/nasaikubra/view?amr_b=:amr_b&amr_ch=:amr_ch"
      },
      {
        "source": "/bayhaqi/:amr_b/ch-:amr_ch",
        "destination": "/hadith/bayhaqi/view?amr_b=:amr_b&amr_ch=:amr_ch"
      },
      {
        "source": "/darimi/:amr_b/ch-:amr_ch",
        "destination": "/hadith/darimi/view?amr_b=:amr_b&amr_ch=:amr_ch"
      },
      {
        "source": "/ibnhibban/:amr_b/ch-:amr_ch",
        "destination": "/hadith/ibnhibban/view?amr_b=:amr_b&amr_ch=:amr_ch"
      },
      {
        "source": "/ahmad/:amr_b/ch-:amr_ch",
        "destination": "/hadith/ahmad/view?amr_b=:amr_b&amr_ch=:amr_ch"
      },
      {
        "source": "/hakim/:amr_b/ch-:amr_ch",
        "destination": "/hadith/hakim/view?amr_b=:amr_b&amr_ch=:amr_ch"
      },
      {
        "source": "/bukhari/:amr_b",
        "destination": "/hadith/bukhari/view?amr_b=:amr_b"
      },
      {
        "source": "/muslim/:amr_b",
        "destination": "/hadith/muslim/view?amr_b=:amr_b"
      },
      {
        "source": "/abudawood/:amr_b",
        "destination": "/hadith/abudawood/view?amr_b=:amr_b"
      },
      {
        "source": "/malik/:amr_b",
        "destination": "/hadith/malik/view?amr_b=:amr_b"
      },
      {
        "source": "/adab/:amr_b",
        "destination": "/hadith/adab/view?amr_b=:amr_b"
      },
      {
        "source": "/tirmidhi/:amr_b",
        "destination": "/hadith/tirmidhi/view?amr_b=:amr_b"
      },
      {
        "source": "/ibnmajah/:amr_b",
        "destination": "/hadith/ibnmajah/view?amr_b=:amr_b"
      },
      {
        "source": "/nasai/:amr_b",
        "destination": "/hadith/nasai/view?amr_b=:amr_b"
      },
      {
        "source": "/riyadussaliheen/:amr_b",
        "destination": "/hadith/riyadussaliheen/view?amr_b=:amr_b"
      },
      {
        "source": "/shamail/:amr_b",
        "destination": "/hadith/shamail/view?amr_b=:amr_b"
      },
      {
        "source": "/qudsi/:amr_b",
        "destination": "/hadith/qudsi/view?amr_b=:amr_b"
      },
      {
        "source": "/nawawi/:amr_b",
        "destination": "/hadith/nawawi/view?amr_b=:amr_b"
      },
      {
        "source": "/nasaikubra/:amr_b",
        "destination": "/hadith/nasaikubra/view?amr_b=:amr_b"
      },
      {
        "source": "/bayhaqi/:amr_b",
        "destination": "/hadith/bayhaqi/view?amr_b=:amr_b"
      },
      {
        "source": "/darimi/:amr_b",
        "destination": "/hadith/darimi/view?amr_b=:amr_b"
      },
      {
        "source": "/ibnhibban/:amr_b",
        "destination": "/hadith/ibnhibban/view?amr_b=:amr_b"
      },
      {
        "source": "/ahmad/:amr_b",
        "destination": "/hadith/ahmad/view?amr_b=:amr_b"
      },
      {
        "source": "/hakim/:amr_b",
        "destination": "/hadith/hakim/view?amr_b=:amr_b"
      },
      {
        "source": "/bukhari/:amr_b/:amr_h",
        "destination": "/hadith/bukhari/view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/muslim/:amr_b/:amr_h",
        "destination": "/hadith/muslim/view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/abudawood/:amr_b/:amr_h",
        "destination": "/hadith/abudawood/view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/malik/:amr_b/:amr_h",
        "destination": "/hadith/malik/view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/adab/:amr_b/:amr_h",
        "destination": "/hadith/adab/view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/tirmidhi/:amr_b/:amr_h",
        "destination": "/hadith/tirmidhi/view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/ibnmajah/:amr_b/:amr_h",
        "destination": "/hadith/ibnmajah/view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/nasai/:amr_b/:amr_h",
        "destination": "/hadith/nasai/view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/riyadussaliheen/:amr_b/:amr_h",
        "destination": "/hadith/riyadussaliheen/view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/shamail/:amr_b/:amr_h",
        "destination": "/hadith/shamail/view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/nasaikubra/:amr_b/:amr_h",
        "destination": "/hadith/nasaikubra/view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/bayhaqi/:amr_b/:amr_h",
        "destination": "/hadith/bayhaqi/view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/darimi/:amr_b/:amr_h",
        "destination": "/hadith/darimi/view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/ibnhibban/:amr_b/:amr_h",
        "destination": "/hadith/ibnhibban/view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/ahmad/:amr_b/:amr_h",
        "destination": "/hadith/ahmad/view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/hakim/:amr_b/:amr_h",
        "destination": "/hadith/hakim/view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/bukhari/i:amr_r",
        "destination": "/hadith/bukhari/view?amr_r=:amr_r"
      },
      {
        "source": "/muslim/i:amr_r",
        "destination": "/hadith/muslim/view?amr_r=:amr_r"
      },
      {
        "source": "/abudawood/i:amr_r",
        "destination": "/hadith/abudawood/view?amr_r=:amr_r"
      },
      {
        "source": "/malik/i:amr_r",
        "destination": "/hadith/malik/view?amr_r=:amr_r"
      },
      {
        "source": "/adab/i:amr_r",
        "destination": "/hadith/adab/view?amr_r=:amr_r"
      },
      {
        "source": "/tirmidhi/i:amr_r",
        "destination": "/hadith/tirmidhi/view?amr_r=:amr_r"
      },
      {
        "source": "/ibnmajah/i:amr_r",
        "destination": "/hadith/ibnmajah/view?amr_r=:amr_r"
      },
      {
        "source": "/riyadussaliheen/i:amr_r",
        "destination": "/hadith/riyadussaliheen/view?amr_r=:amr_r"
      },
      {
        "source": "/shamail/i:amr_r",
        "destination": "/hadith/shamail/view?amr_r=:amr_r"
      },
      {
        "source": "/qudsi/i:amr_r",
        "destination": "/hadith/qudsi/view?amr_r=:amr_r"
      },
      {
        "source": "/nawawi/i:amr_r",
        "destination": "/hadith/nawawi/view?amr_r=:amr_r"
      },
      {
        "source": "/nasaikubra/i:amr_r",
        "destination": "/hadith/nasaikubra/view?amr_r=:amr_r"
      },
      {
        "source": "/nasai/i:amr_r",
        "destination": "/hadith/nasai/view?amr_r=:amr_r"
      },
      {
        "source": "/bayhaqi/i:amr_r",
        "destination": "/hadith/bayhaqi/view?amr_r=:amr_r"
      },
      {
        "source": "/darimi/i:amr_r",
        "destination": "/hadith/darimi/view?amr_r=:amr_r"
      },
      {
        "source": "/ibnhibban/i:amr_r",
        "destination": "/hadith/ibnhibban/view?amr_r=:amr_r"
      },
      {
        "source": "/ahmad/i:amr_r",
        "destination": "/hadith/ahmad/view?amr_r=:amr_r"
      },
      {
        "source": "/hakim/i:amr_r",
        "destination": "/hadith/hakim/view?amr_r=:amr_r"
      },
      {
        "source": "/qudsi/embed",
        "destination": "/hadith/qudsi/embedded-view"
      },
      {
        "source": "/nawawi/embed",
        "destination": "/hadith/nawawi/embedded-view"
      },
      {
        "source": "/bukhari:amr_r/embed",
        "destination": "/hadith/bukhari/embedded-view?amr_b=:amr_b&amr_r=:amr_r"
      },
      {
        "source": "/muslim:amr_r/embed",
        "destination": "/hadith/muslim/embedded-view?amr_b=:amr_b&amr_r=:amr_r"
      },
      {
        "source": "/abudawood:amr_r/embed",
        "destination": "/hadith/abudawood/embedded-view?amr_b=:amr_b&amr_r=:amr_r"
      },
      {
        "source": "/malik:amr_r/embed",
        "destination": "/hadith/malik/embedded-view?amr_b=:amr_b&amr_r=:amr_r"
      },
      {
        "source": "/adab:amr_r/embed",
        "destination": "/hadith/adab/embedded-view?amr_b=:amr_b&amr_r=:amr_r"
      },
      {
        "source": "/tirmidhi:amr_r/embed",
        "destination": "/hadith/tirmidhi/embedded-view?amr_b=:amr_b&amr_r=:amr_r"
      },
      {
        "source": "/ibnmajah:amr_r/embed",
        "destination": "/hadith/ibnmajah/embedded-view?amr_b=:amr_b&amr_r=:amr_r"
      },
      {
        "source": "/riyadussaliheen:amr_r/embed",
        "destination": "/hadith/riyadussaliheen/embedded-view?amr_b=:amr_b&amr_r=:amr_r"
      },
      {
        "source": "/shamail:amr_r/embed",
        "destination": "/hadith/shamail/embedded-view?amr_b=:amr_b&amr_r=:amr_r"
      },
      {
        "source": "/nasaikubra:amr_r/embed",
        "destination": "/hadith/nasaikubra/embedded-view?amr_b=:amr_b&amr_r=:amr_r"
      },
      {
        "source": "/nasai:amr_r/embed",
        "destination": "/hadith/nasai/embedded-view?amr_b=:amr_b&amr_r=:amr_r"
      },
      {
        "source": "/bayhaqi:amr_r/embed",
        "destination": "/hadith/bayhaqi/embedded-view?amr_b=:amr_b&amr_r=:amr_r"
      },
      {
        "source": "/darimi:amr_r/embed",
        "destination": "/hadith/darimi/embedded-view?amr_b=:amr_b&amr_r=:amr_r"
      },
      {
        "source": "/ibnhibban:amr_r/embed",
        "destination": "/hadith/ibnhibban/embedded-view?amr_b=:amr_b&amr_r=:amr_r"
      },
      {
        "source": "/ahmad:amr_r/embed",
        "destination": "/hadith/ahmad/embedded-view?amr_b=:amr_b&amr_r=:amr_r"
      },
      {
        "source": "/hakim:amr_r/embed",
        "destination": "/hadith/hakim/embedded-view?amr_b=:amr_b&amr_r=:amr_r"
      },
      {
        "source": "/bukhari/:amr_b/:amr_h/embed",
        "destination": "/hadith/bukhari/embedded-view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/muslim/:amr_b/:amr_h/embed",
        "destination": "/hadith/muslim/embedded-view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/abudawood/:amr_b/:amr_h/embed",
        "destination": "/hadith/abudawood/embedded-view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/malik/:amr_b/:amr_h/embed",
        "destination": "/hadith/malik/embedded-view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/adab/:amr_b/:amr_h/embed",
        "destination": "/hadith/adab/embedded-view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/tirmidhi/:amr_b/:amr_h/embed",
        "destination": "/hadith/tirmidhi/embedded-view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/ibnmajah/:amr_b/:amr_h/embed",
        "destination": "/hadith/ibnmajah/embedded-view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/nasai/:amr_b/:amr_h/embed",
        "destination": "/hadith/nasai/embedded-view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/riyadussaliheen/:amr_b/:amr_h/embed",
        "destination": "/hadith/riyadussaliheen/embedded-view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/shamail/:amr_b/:amr_h/embed",
        "destination": "/hadith/shamail/embedded-view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/nasaikubra/:amr_b/:amr_h/embed",
        "destination": "/hadith/nasaikubra/embedded-view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/bayhaqi/:amr_b/:amr_h/embed",
        "destination": "/hadith/bayhaqi/embedded-view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/darimi/:amr_b/:amr_h/embed",
        "destination": "/hadith/darimi/embedded-view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/ibnhibban/:amr_b/:amr_h/embed",
        "destination": "/hadith/ibnhibban/embedded-view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/ahmad/:amr_b/:amr_h/embed",
        "destination": "/hadith/ahmad/embedded-view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/hakim/:amr_b/:amr_h/embed",
        "destination": "/hadith/hakim/embedded-view?amr_b=:amr_b&amr_h=:amr_h"
      },
      {
        "source": "/quran/:amr_s(\\d+)/p:amr_rp(\\d+)",
        "destination": "/quran/reader?amr_s=:amr_s&amr_rp=:amr_rp"
      },
      {
        "source": "/quran/p:amr_p(\\d+)",
        "destination": "/quran/reader?amr_p=:amr_p"
      },
      {
        "source": "/quran/j:amr_j(\\d+)",
        "destination": "/quran/reader?amr_j=:amr_j"
      },
      {
        "source": "/quran/:amr_s(\\d+)/:amr_a(\\d+)",
        "destination": "/quran/reader?amr_s=:amr_s&?amr_a=:amr_a"
      },
      {
        "source": "/quran/:amr_s(\\d+)",
        "destination": "/quran/reader?amr_s=:amr_s"
      },
      {
        "source": "/:amr_s(\\d+)/:amr_ar",
        "destination": "/quran/reader?var=simple&amr_s=:amr_s&?amr_ar=:amr_ar"
      },
      {
        "source": "/:amr_s(\\d+)",
        "destination": "/quran/reader?var=simple&amr_s=:amr_s"
      },
      {
        "source": "/assist/:tab",
        "destination": "/assist?tab=:tab"
      }
    ],
    "beforeFiles": [
      {
        "source": "/fe-static/1.6.33/_next/:path+",
        "destination": "/_next/:path+"
      }
    ],
    "fallback": []
  },
  "sortedPages": [
    "/_app",
    "/_error"
  ]
};self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()