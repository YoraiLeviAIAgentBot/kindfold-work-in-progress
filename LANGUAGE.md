# The language

Work in progress. Everything here can still change.

Kindfold is a language with two faces.

- **A concept** is anything worth a name: a big picture, a thing somebody does, a question, a task, a part of a program, one function.
- **Its body** is a folder or a file. That is where the concept lies, what it holds, and what it says about itself.

Between both stands the **form**: what this *kind* of concept is, what it must say, what may lie inside it, and how it is drawn. All forms lie side by side in one flat folder, `forms/`. The drawing program knows no kind by name. A new kind is a new file in `forms/`, never a change in the program.

## A concept

A folder with an `about.toml`, or a single `NAME.toml` beside it. Both mean the same. A file can grow into a folder when it gets something inside, and nobody who points at it has to change.

```toml
is      = "part"                 # its kind: a file in forms/
name    = "wait for a gap to speak"
promise = "finds the moment when I can be heard"
talks_to = ["notice-who-is-speaking"]     # a link: the folder or file name of another concept
```

- **Inside** = lies in its folder. Nesting is never written down a second time.
- **Links** go across: one name, or a list of names. A name that stands twice in the tree is written with its parent, `parent/name`.
- **A link can speak:** `{to = "oven", says = "if the dough is too wet"}` instead of the bare name. It can say more, if its form knows the fields: `{to = "adapter", says = "messages", over = "a socket"}`. And a link may stand inside a link: `keeps = "the-agreement"` in there says which agreement holds for *this* connection.
- **The body in a technology** is any other file: `add.py` beside `add.toml` belongs to `add`; every other file belongs to the folder it lies in. It is shown as code, word by word.
- **Long text** stands in `.md` files in the same folder. README.md comes first.
- `order` sorts brothers; without it, by name.

## A form

`forms/part.toml`

```toml
is       = "kind"
says     = "a piece inside one program, with one promise"
like     = "thing"               # takes over everything of that form, and may change it
face     = "design"              # idea, design or code: how close to a machine
holds    = ["class", "function"] # which kinds may lie inside; missing = any
must     = ["promise"]           # without it, check says so

[fields.tests]                   # a field that this kind knows
says  = "names of its tests"
show  = "count"                  # text, list, count, pairs, files, table, bars, code, hidden
label = "tests"
one_of = ["yes", "no"]           # left out: anything

[draw]
as     = "box"                   # box, row, steps, chip, hidden
colour = "#1f5fbf"
kids   = "bag"                   # how its inside lies: down (one below the other), right (one after the other), bag (things without an order)
columns = 3                      # at most so many side by side, fewer where it is narrow; left out: as many as fit
```

**Bars.** `show = "bars"` draws rows of `{who, from, to, what, why}` on one scale, one line for each `who`; `unit = "s"` writes the unit beside the numbers.

**Being like another one.** `must` adds up (`drop = [...]` takes one away), `fields` join one by one, `draw` is overwritten value by value. Wherever a form names kinds (`holds`, `to`, `of`, `shows`), every kind that is like them counts, too. So a new kind never changes an old file.

**A good start.** `example = '...'` in a field shows `new` the shape of its value. `starts = '''...'''` is what `new` writes into an empty concept of that kind.

**When a shape isn't enough.** Beside `forms/recipe.toml` may lie `forms/recipe.html`, a piece of page with holes: `{name}`, `{kind}`, `{fields}`, `{links}`, `{text}`, `{inside}`, or the name of any field. What people wrote is put in as text, never as page. There is no logic in it.

**Forms are concepts, too.** `forms/kind.toml`, `link.toml` and `view.toml` say what a form has to say. So the program can check and draw `forms/` like any other folder.

A single concept may have a `[draw]` of its own, too: it changes only what it names, for instance `kids = "down"` for this one alone. The first folder can say there which question its picture opens with, `opens = "what-comes-first"` (the name of a view); left out, it opens with the first one in order.

**Found, not written.** Some concepts lie in a text already, such as the functions in pseudocode. A form can say how to find them; then nobody writes them down twice.

```toml
[found]
in      = ["inside.md"]          # in which texts
of      = ["part", "class"]      # inside which kinds
pattern = '^def (?P<name>\w+)\((?P<takes>.*?)\)'    # each named group becomes a field
```

## A link

`forms/talks_to.toml`; its name is the field in the concept.

```toml
is     = "link"
says   = "asks the other one while it works"
back   = "is asked by"           # how the other end reads it
to     = ["part", "project"]     # which kinds may stand at the other end; missing = any
[draw]
line   = "arrow"                 # arrow, line, dashed, way, none
colour = "#16161a"

[fields.over]                    # what a single link may say, besides says
says  = "what carries it"
label = "over"
```

`line = "way"` doesn't go from the concept to each name, but from the first name to the second, to the third, and so on: a route. The same stop may come twice. It is drawn in the colour of the concept that names the stops; tap that one, and the stops are numbered.

## A view

One question, asked of every concept at once. A view is a file in `forms/`, too.

```toml
is     = "view"
asks   = "What happens if it dies?"
of     = ["project", "part"]     # whom it asks; missing = all but what was found in texts
look   = ["if"]                  # it is answered when one of these fields says something
words  = ["proposed", "guess"]   # or: one of these words stands in any field or text
above  = true                    # an answer of the folder above counts
shows  = ["project", "part"]     # which kinds are drawn, too: a question draws whom it asks, with the names of the folders around them; without a question, missing = all
faces  = ["idea"]               # or by depth: idea, design, code
back   = "makes_real"            # or: it is answered when somebody points at it with this link
missing = true                   # turned round: only the ones without an answer
silent = "nobody has thought of it"      # what stands there in red without an answer; "" = nothing, it is no hole
brief  = false                 # boxes show everything; left out: name, promise and answer, and all of it when tapped
lines  = ["talks_to"]            # links whose lines are switched on with it
order  = 3
```

## The two faces, joined

One link is special only by its meaning, not in the program: **makes_real**. A design makes an idea real, a class makes a design real. So one idea can have several bodies, in several languages or technologies, and each of them says which idea it serves. An idea can say what has to be true for every body: `examples = [{given = "…", get = "…"}]`. "What makes this idea real?" is then an ordinary view.

**Tried, not only said.** When the examples are values and not words, `kindfold try FOLDER` runs each program against them:

```toml
# thoughts/split-evenly.toml, the idea
examples = [{ total = 1000, people = 3, shares = [334, 333, 333] }]

# in-python/about.toml, one of its bodies, with shares.py beside it
takes      = "total: int, people: int"      # these go in; the one field left over has to come out
makes_real = "split-evenly"
# calls    = "shares"                       # the function's name; left out: the name of the file
```

`forms/python.toml` and `forms/javascript.toml` say how a program in that language is called (`is = "technology"`: `files`, `run`, `call`). A further language is one more file there, never a change in Kindfold. Three answers are possible: *right*, *wrong* with the example that didn't come out, and *not tried* with the reason, such as "no node on this computer". *Right* means right for these examples, no more. If several programs lie in the folder, `calls` names the one that is meant, and the others are its helpers. `check` and `draw` never run anything; `try`, and `draw FOLDER OUT --try`, which shows the results in the picture, do run the code that lies in FOLDER, so use it on folders you trust.

## What the program does

```
python3 -m kindfold check FOLDER          every broken promise, with file and field; ends with 1 if there is one
python3 -m kindfold try   FOLDER          runs each program against the examples of its idea; ends with 1 if one comes out wrong
python3 -m kindfold draw  FOLDER OUT      one page, no server, no network
python3 -m kindfold new                    which kinds, links and views there are
python3 -m kindfold new   KIND PATH       an empty concept of that kind, with everything it must say
```

It needs Python 3.11 or newer, and nothing else. `forms/` is looked for in FOLDER first, then beside the program; a form in FOLDER wins.

## Between read and the others

`kindfold.read.load(folder)` gives a `World`:

- `world.root`: the first concept. Each concept: `path` (relative), `key` (folder or file name), `kind`, `name`, `data` (all fields as written), `text` (list of (file name, text)), `files` (the same for its body in a technology), `kids`, `up`.
- `world.kinds`, `world.links`, `world.views`: the forms by name, `like` already worked in.
- `world.find(name, from_concept)`: the concept a link means, or None; `world.ends(concept)`: its links as (link, form, name as written, concept or None, what it says); `world.is_a(kind, [kinds])`; `world.wrong`: files that can't be read; `world.all()`: every concept.
