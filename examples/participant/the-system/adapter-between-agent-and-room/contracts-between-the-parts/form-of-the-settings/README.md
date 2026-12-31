# form of the settings

## every field

### settings

```
SETTING = {name: text, start: value, range: {from, to} | {one_of: […]}, counts_from: at once | next step | next line | next sentence | next thought | next start, who_may: me | whoever runs me*, says: text}
my-settings.yaml = {form: 2, LAYER: {PART: {NAME: value | {is: value, because: text, since: time}}}}      LAYER = "all rooms", a kind of room, one room, or "now: ROOM" (goes when the room is over). Written out in the box "settings"
CALCULATED values stand in no file: name = formula, only shown.
```

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **contracts-between-the-parts/settings.schema.json** | **rule** every value has a start, a range, an owner | choose, settings | out_of_range | – |
