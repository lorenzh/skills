"""Run with the candidate src on PYTHONPATH and one of attrs, click or packaging."""
import io, pickle, sys

def attrs():
    import attr
    import attrs

    def instances():
        @attrs.define
        class Item:
            key: int = attrs.field(metadata={"unit": "kg"})
        obj = Item(1)
        for api in (attr, attrs):
            assert api.fields(obj).key is api.fields(Item).key
            assert api.fields(obj).key.metadata["unit"] == "kg"

    def aliases():
        seen = []
        def transform(cls, fields):
            seen.extend((f.alias, f.alias_is_default) for f in fields)
            return [f.evolve(name="new" + str(i)) for i, f in enumerate(fields)]
        @attrs.define(field_transformer=transform)
        class Item:
            _first: int
            second: int = attrs.field(alias="input")
        assert seen == [("first", True), ("input", False)]
        assert Item(new0=4, input=2).new0 == 4
        assert attrs.fields(Item).new1.alias == "input"

    def validators():
        v = attrs.validators
        calls = []
        def watch(obj, field, value):
            calls.append(value)
        @attrs.define
        class Record:
            x = attrs.field(validator=v.deep_mapping([v.instance_of(str), watch], (v.instance_of(int), watch), [v.instance_of(dict), watch]))
            y = attrs.field(validator=v.deep_iterable((v.instance_of(int), watch), [v.instance_of(list), watch]))
        Record({"k": 3}, [7])
        assert all(calls.count(v) == 1 for v in ({"k":3}, "k", 3, [7], 7))
        try:
            Record({"k":"bad"}, [7])
        except TypeError:
            return
        raise AssertionError("invalid mapping accepted")

    def compatibility():
        try:
            attrs.fields(object())
        except TypeError:
            pass
        else:
            raise AssertionError
        @attrs.define
        class Box:
            _key: int
            data: list = attrs.field(validator=attrs.validators.deep_iterable(attrs.validators.instance_of(int)))
        assert Box(key=1, data=[2])._key == 1

    return instances, aliases, validators, compatibility

def packaging():
    from packaging.requirements import Requirement
    from packaging.specifiers import SpecifierSet

    def spacing():
        for s in ("===0,>= 0","===0, >=0","===0,!= 1.0","===foo, != 2"):
            assert Requirement("x"+s).specifier == SpecifierSet(s)

    def composite():
        r = Requirement('x[dev] (===0,>= 0) ; python_version >= "3.9"')
        assert r.extras == {"dev"} and r.marker is not None
        r.specifier.prereleases = False
        copy = pickle.loads(pickle.dumps(r))
        assert copy == r and copy.specifier.prereleases is False

    def policy():
        for spec in ("x>=1","x>=1a1"):
            for p in (True,False,None):
                r = Requirement(spec)
                r.specifier.prereleases = p
                copy = pickle.loads(pickle.dumps(r))
                assert copy.specifier._prereleases is p
                assert copy.specifier.prereleases == r.specifier.prereleases

    def compatibility():
        r = Requirement.__new__(Requirement)
        r.__setstate__("pkg>=1")
        assert r.name == "pkg"
        r.__setstate__({"name":"legacy","specifier":SpecifierSet(">=1"),"extras":set(),"marker":None,"url":None})
        assert r.name == "legacy"
        for state in (42, ("pkg",42)):
            try:
                r.__setstate__(state)
            except TypeError:
                continue
            raise AssertionError
        for bad in ("x===0,>= ", "x (===0,!= )"):
            try:
                Requirement(bad)
            except ValueError:
                continue
            raise AssertionError

    return spacing, composite, policy, compatibility

def click():
    import click
    from click.testing import CliRunner

    def prompt(color, err, confirm):
        @click.command(context_settings={"color":color})
        def cmd():
            get = click.confirm if confirm else click.prompt
            assert get(click.style("Question",fg="red"),err=err)
        result = CliRunner().invoke(cmd, input="y\n",color=False)
        assert not result.exception, result.exception
        stream = result.stderr if err else result.stdout
        assert "Question" in stream and ("\x1b" in stream) == color, repr(stream)

    def confirm():
        for err in (False, True):
            prompt(False,err,True)

    def ask():
        for err in (True, False):
            prompt(False,err,False)

    def progress():
        class Tty(io.StringIO):
            def isatty(self):
                return True
        for n in range(1,8):
            f = Tty()
            with click.progressbar(length=7,file=f,show_pos=True,update_min_steps=3) as bar:
                for _ in range(n):
                    bar.update(1)
            assert bar.pos == n and f"{n}/7" in f.getvalue()
        with click.progressbar(range(5),file=Tty(),update_min_steps=3) as bar:
            list(bar)
        assert bar.pos == 5

    def compatibility():
        for confirm in (True,False):
            prompt(True,False,confirm)
        f = io.StringIO()
        with click.progressbar(range(4),file=f,label="label",update_min_steps=2) as bar:
            assert list(bar) == list(range(4))
        assert f.getvalue().strip() == "label"

    return confirm, ask, progress, compatibility

if __name__ == "__main__":
    for check in {"click":click,"packaging":packaging,"attrs":attrs}[sys.argv[1]]():
        try:
            check()
        except Exception as exc:
            print("-",end="")
            print(check.__name__, repr(exc),file=sys.stderr)
        else:
            print("+",end="")
    print()
