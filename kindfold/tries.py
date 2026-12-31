"""Holds every body against the examples of its idea. It knows no language: forms/python.toml and its neighbours say how one is called."""
import json, os, shutil, subprocess

RIGHT, WRONG, NOT = 'right', 'wrong', 'not tried'
IN_WORDS = 'the examples are told in words'


def names(takes):
    """total: int, people: dict[str, int] -> [total, people]; a comma inside brackets separates nothing"""
    L, deep = [''], 0
    for z in str(takes):
        deep += (z in '([{') - (z in ')]}')
        if z == ',' and not deep: L.append('')
        else: L[-1] += z
    return [x.split(':')[0].split('=')[0].strip() for x in L if x.strip()]


def split(examples, takes):
    """each example as (what goes in, what has to come out); None when that can't be told apart"""
    L = []
    for x in examples:
        rest = [k for k in x if k not in takes] if isinstance(x, dict) else []
        if len(rest) != 1 or any(t not in x for t in takes): return None
        L.append(([x[t] for t in takes], x[rest[0]]))
    return L


def odd(examples):
    """the first example whose fields are not those of the one before it, such as twise beside twice; or None"""
    for i, (a, b) in enumerate(zip(examples, examples[1:]), 2):
        if isinstance(a, dict) and isinstance(b, dict) and a.keys() != b.keys():
            says = lambda x, y: ', '.join(k for k in x if k not in y) or 'nothing more'
            return f'example {i} has other fields than example {i - 1}: {says(b, a)} instead of {says(a, b)}'


def same(a, b):
    """2 and 2.0 are the same, 1 and true are not"""
    if isinstance(a, bool) or isinstance(b, bool): return a is b
    if isinstance(a, list) and isinstance(b, list): return len(a) == len(b) and all(map(same, a, b))
    if isinstance(a, dict) and isinstance(b, dict): return a.keys() == b.keys() and all(same(a[k], b[k]) for k in a)
    return a == b


def in_words(examples):
    return all(not isinstance(x, dict) or all(isinstance(v, str) for v in x.values()) for x in examples)


def program(c, techs):
    """(file, its technology, None) of this body, or (None, None, why not); what else lies there are its helpers"""
    L = [(f, t) for f, _ in c.files for t in [next((t for t in techs if any(f.endswith(z) for z in t['files'])), None)]]
    if not L: return None, None, 'no program lies beside it'
    can = [x for x in L if x[1]]
    if not can: return None, None, f'no form says how {L[0][0]} is called'
    stem = lambda f: os.path.splitext(os.path.basename(f))[0]
    for want in (c.data.get('calls'), c.key):
        hit = [x for x in can if stem(x[0]) == want]
        if len(hit) == 1: return *hit[0], None
    if len(can) == 1: return *can[0], None
    return None, None, 'several programs lie there; “calls” has to name the one that is meant'


def call(tech, file, function, gives, seconds=10):
    """runs one body once with all examples; (results, None) or (None, why not)"""
    run = next((r for r in tech['run'] if shutil.which(r[0])), None)
    if not run: return None, 'no ' + ' or '.join(r[0] for r in tech['run']) + ' on this computer'
    try: p = subprocess.run([*run, tech['call'], file, function], input=json.dumps(gives), capture_output=True, text=True, timeout=seconds, cwd=os.path.dirname(file))
    except subprocess.TimeoutExpired: return [], f'no answer within {seconds} s'
    if p.returncode: return [], (p.stderr.strip().splitlines() or [f'ended with {p.returncode}'])[-1]
    try: return json.loads(p.stdout.splitlines()[-1]), None
    except (ValueError, IndexError): return [], 'its answer is not JSON'


def tries(world):
    """(body, idea, right | wrong | not tried, what was seen) for each body that points at something with examples"""
    techs = [f for f in world.forms.values() if f.get('is') == 'technology']
    for c in world.all():
        for n, l, x, idea, s in world.ends(c):
            examples = idea.data.get(l['tries']) if idea and l.get('tries') else None
            inside = not c.files and any(z is idea for k in c.all() if k is not c for m, _, _, z, _ in world.ends(k) if m == n)
            if examples and not inside: yield c, idea, *one(world, c, examples, techs)      # what lies inside it is tried instead


def one(world, c, examples, techs):
    E = split(examples, names(c.data.get('takes', '')))
    if E is None and in_words(examples): return NOT, IN_WORDS
    f, tech, why = program(c, techs)
    if why: return NOT, why
    if odd(examples): return NOT, odd(examples)
    if E is None: return NOT, f'“takes” says {c.data.get("takes") or "nothing"}, and that doesn’t leave exactly one value of each example to come out'
    try: json.dumps(E)
    except TypeError: return NOT, 'an example holds something that can’t be handed over, such as a date'
    here = os.path.join(world.folder, c.path); here = os.path.dirname(here) if here.endswith('.toml') else here
    got, why = call(tech, os.path.abspath(os.path.join(here, f)), c.data.get('calls', os.path.splitext(os.path.basename(f))[0]), [a for a, _ in E])
    if got is None: return NOT, why
    if why: return WRONG, why
    if not isinstance(got, list) or len(got) != len(E): return WRONG, f'{len(E)} examples went in, and not {len(E)} answers came out'
    bad = [f'given {json.dumps(a)}: {json.dumps(g)}, should be {json.dumps(w)}' for (a, w), g in zip(E, got) if not same(g, w)]
    return (WRONG, '; '.join(bad)) if bad else (RIGHT, f'{len(E)} of {len(E)} examples')
