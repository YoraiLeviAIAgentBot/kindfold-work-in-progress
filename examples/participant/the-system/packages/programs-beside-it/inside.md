# programs beside it: inside, for whoever installs them

Read in the makers' pages and code on 31 December 2026; nothing was run. The values in the column “ours” are proposed.

## Asterisk, for the phone

**The image.** Asterisk says that it keeps no packages of its own: [its page](https://docs.asterisk.org/Getting-Started/Installing-Asterisk/Alternate-Install-Methods/). Debian 13 has none either. Debian's next version has [24.0.0](https://api.ftp-master.debian.org/madison?package=asterisk), for amd64 and arm64, and the part we need, chan_websocket, is in it (read in Debian's list of files). So:

```
# services/phone-exchange/Containerfile       proposed, never built
FROM docker.io/library/debian:testing-slim@sha256:…
RUN apt-get update && apt-get install -y --no-install-recommends asterisk=1:24.0.0+dfsg+~cs6.17.60671434-2
USER asterisk
CMD ["asterisk", "-f"]
```

- This Debian moves on by itself. Once built, the image stays as it is; to build the same one again, the address of the packages has to be a fixed day of snapshot.debian.org (proposed).
- Other ways: building it from its source, the version its maker repairs first; or [andrius/asterisk](https://hub.docker.com/r/andrius/asterisk), made by one person, with many versions.

**What the phone company tells the person:** server, user name, password, number; and which kinds of sound it takes. The password goes into the password store.

| file | what stands in it | ours |
|---|---|---|
| pjsip.conf | how it signs in at the company: registration, auth, endpoint, aor, identify | from the four answers; Asterisk signs in there itself, so nothing is opened by hand |
| pjsip.conf, behind a router | external_media_address, external_signaling_address, local_net | only if the computer has no address of its own |
| rtp.conf | the numbers of the ports for sound | 10000 to 10099: enough for 25 calls or more, our sum |
| http.conf | where our program reaches it | enabled = yes, bindaddr = its address in the net `beside-phone`, port 8088; never the computer's |
| ari.conf | one user for each agent, with a password of its own | [ada], [bob]; allowed_origins stays empty: no browser |
| extensions.conf | which number belongs to whom | the number of ada → Stasis(participant-ada) |
| chan_websocket.conf | the form of the orders | JSON; the older form will be taken out, says its page |

**One Asterisk for several agents:** each takes calls under a name of its own, Stasis(participant-ada). Its page says that each such application can only touch the calls it controls. Whether ada's user could sign in under bob's name isn't said there; so it needs to be tested: phone_keys_apart.

Read: [orders](https://docs.asterisk.org/Configuration/Interfaces/Asterisk-REST-Interface-ARI/Asterisk-Configuration-for-ARI/) · [sound](https://docs.asterisk.org/Configuration/Channel-Drivers/WebSocket/) · [behind a router](https://docs.asterisk.org/Configuration/Channel-Drivers/SIP/Configuring-res_pjsip/Configuring-res_pjsip-to-work-through-NAT/)

## Attendee, for Google Meet

**The image:** its own Dockerfile, at one fixed version, for instance v1.119.0 of 30 December 2026. Only for amd64. It brings a Chrome of a fixed version with it. One image, four programs out of it:

| program | started with | mark |
|---|---|---|
| web | gunicorn, on port 8000 | gunicorn stands in its list of libraries; the exact line isn't in its public pages: hole |
| worker | `celery -A attendee worker`; each meeting runs in here | read, from its file for developing |
| scheduler | `python manage.py run_scheduler` | read, the same |
| once for each new version | `python manage.py migrate`, before the others | read |
| beside them | postgres:15.3-alpine and redis:7-alpine | read, the same file; Redis brings orders, Postgres keeps |

**Its settings.** Left out here = its own start value stays.

| setting | ours | why |
|---|---|---|
| DJANGO_SETTINGS_MODULE | attendee.settings.production | the other one is for developing |
| DJANGO_SECRET_KEY, CREDENTIALS_ENCRYPTION_KEY | made once by its `init_env.py`, into the password store | another second key: what it stored can't be opened any more |
| POSTGRES_HOST, _DB, _USER, _PASSWORD | our own Postgres | |
| POSTGRES_SSL_REQUIRE | false | the way stays inside its own net |
| REDIS_URL | redis://redis:6379/5 | the same |
| DJANGO_SSL_REQUIRE | false | our program reaches it inside `beside-meet`; else every request is sent on to https |
| ALLOWED_HOSTS | its name in that net | its start value lets everybody in |
| REQUIRE_HTTPS_WEBHOOKS | false | its messages reach us inside the same net |
| DISABLE_EMAIL | true | the letter for the first sign-in then stands in the log |
| DISABLE_SIGNUP | true, after the first account | nobody else makes one |
| MASK_TRANSCRIPT_IN_LOGS | true | no words of people in its log |
| ENABLE_VIEWING_RECORDING_CONTENT | false | nobody reads along on its page |
| SENTRY_DSN, ERROR_REPORTS_RECEIVER_EMAIL_ADDRESS | not set | it reports to nobody |
| AWS_… | not set, first try | needs to be tested; else a small store of our own, AWS_ENDPOINT_URL |
| SSL_CERT_FILE | a file with the usual certificates and ours | for the sound, below |
| ENABLE_CHROME_SANDBOX | hole | false in its file for developing, true for another part with extra rights. Without it a web page has one wall less |

**The person, once:** `participant service start meeting-guest` · opens its page, makes the first account; the link to confirm it stands in the log · makes a key for the program there · `participant login ada ada-meet` asks for this key · sets DISABLE_SIGNUP, starts it again.

**The certificate, proposed.** The service makes one of our own at the first start: for the name of our room program in `beside-meet`, 10 years, its key only for that room program. Attendee opens the sound with Python's usual check (`connect(url)`, nothing more), and that check can be given another list of trusted certificates by SSL_CERT_FILE. That it does so in this image is our conclusion, from its code and general knowledge; needs to be tested.

**A new version:** a copy of its database first, then `migrate`. Going back takes the old image and that copy; the old program may not read the new form.
