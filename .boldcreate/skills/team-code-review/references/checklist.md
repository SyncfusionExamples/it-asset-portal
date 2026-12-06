# Team review checklist

Check every change against these six items.

1. **Test coverage**: new logic has unit tests in `test/`, and `npm test` passes.
2. **No secrets in code**: no keys, tokens or passwords; read config from the environment.
3. **Input validation**: check arguments and request data; handle empty and invalid input.
4. **Error handling**: catch and report errors; never swallow them.
5. **No dead or debug code**: no `console.log`, commented-out code or unused exports.
6. **Clear naming**: names say what a value holds; no `tmp` or single letters outside short loops.
