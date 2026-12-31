# what a part says it can do

## every field

### card, of every part and every plug

```
{part: text, name: text, version: text, start?: [text], class?: text, behind_gate?: text, form: number, fills: [contract], must_have: [text], better_with: [text], gives: [text], also_gives: [{name, unit?, counts_from?, reads?: text}], how_many: one | one for each room | many, keeps: yes/no, hands_over: [text], hears: words | sound | nothing, leaves_this_computer: yes/no, to?: [text], settings: [SETTING], licence: text, needs: {memory?: number, in MB, graphics_memory?: number, in MB, service?: name of a service beside it, “A big model beside them”, in packages, start}}
leaves_this_computer missing: counts as yes. licence missing: refused; it is shown to whoever plugs it in, before.
```

## Why each file is there

| the file, and its class | why it is there | what comes to it | goes red if that breaks | an experiment can change it: then … |
|---|---|---|---|---|
| **contracts-between-the-parts/card.schema.json** | **rule** a part says what it needs and whether sound leaves | plug_in | must_have_missing | – |
