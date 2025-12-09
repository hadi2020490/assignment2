const results = [];

function evalExp(rhs, q){
  try{
    const value = (() => { let a = 5; return eval(rhs); })();
    return {comment: `Q${q}: let exp${q} = ${rhs};`, code: `let exp${q} = ${rhs};`, result: value};
  }catch(e){
    return {comment: `Q${q}: let exp${q} = ${rhs};`, code: `let exp${q} = ${rhs};`, result: 'Error: '+e.message};
  }
}

const exprs = [
`((4 + 5) && "abc" || false + "test") * (a-- || --a) || (false && (++a + 1)) * "end"`,
`10 * ("foo" && 5 + (++a) || "bar") && (false + "test") || 0 && true`,
`3 + (a-- || "start") * 4 && (--a + "value") * (1 + 2) + "result"`,
`"hello" * (++a + true) || (2 + 3 * "abc") * (0 + 1) + "xyz" && 0`,
`(true || (0 + 1) * "test" && 4) || (false && 3 + "value") * a-- + 2`,
`++a + "abc" && (4 * 2) + 3 || (0 + 1) && (3 * "hello") || a--`,
`("foo" + 5) * (++a + true) || 2 * 3 + (true + 2) || "result"`,
`(0 + 1) && (true + 0) || (false + "test") * 4 && 3 + 2 || "value"`,
`3 * "abc" + (true + 1) || (++a + "test") && (3 + "result") || null`,
`(++a + false) && "start" || 0 + 1 && "value" || 5 * "end" && a++`,
`(false && "hello") + (a++ || 3 + "test") * 4 || 5 * "abc" && 0`,
`"hello" * (true + 0) + 2 || (false + 1) * 3 && "result" || 4 + "test"`,
`5 * (a++ || false) + 2 && (false + "test") || 3 * "end" && 4`,
`(false + "abc") * 2 || (--a + 1) * "start" + 3 && 4 || "end"`,
`(0 + "foo") * 3 + (true && "result") || "start" + (++a + 1) * 4`,
`2 * "end" || (false && true) || "start" + (--a + 2) * 5 && null`,
`3 + 2 * ("test" + a--) && (false + 3) * 5 || 0 + "value" && 4`,
`"start" && (false || 2 * "end") || (++a + 1) * 3 + "result" && 0`,
`((5 + 1) && "foo") || (++a + 2) * (false + 3) + "test" && 7`,
`2 * 3 + "hello" && (false + ++a) * "result" || "end" + 5 || 0`,
`5 * (true + ++a) && ("test" + false) || 7 * (true + 2) + "value"`,
`"foo" + 4 && (++a + 1) * "start" || 5 + 6 * (false + true) && "test"`,
`(false && 2) || (a++ + 1) * "end" && "start" || 4 * 5 && "result"`,
`3 + 2 * "test" || (false + a--) * "hello" && "world" + 1 || 2`,
`(3 + 4) * (false || a--) && 5 || "start" + 1 + "test" && 0`,
`"hello" && 3 * 2 + (a++ + 1) || (false + true) * "result" + "end"`,
`3 * "test" + (true + 2) && (false || "value") || "start" + a++`,
`(false + 1) * "hello" || 3 + (a-- && 5) * "result" || "world"`,
`"start" + 2 * (true || 1) && (false || "value") * 5 + "result"`,
`(true + 3) * "test" || 1 * 5 && (false + "value") + "end" || a--`,
`3 + "end" || 2 * "test" && (++a + true) || "start" + 1`,
`(0 + 3) * (true + false) || 5 * "hello" + 2 && (false + "test")`,
`2 + 3 && ("end" + a++) || (false + "test") * 4 && 5`,
`"hello" + 4 * (false + a--) || 3 && "start" + 1 || (true + "test")`,
`"start" && (a-- || "test") * 4 + 5 && (false + "end") || 2`,
`1 + "value" && (++a + 2) || (3 + "result") * true && 4`,
`"hello" && 2 + "test" || (++a + 3) && (true + "value") + 1`,
`5 * (a-- || "test") && 6 * "result" || 2 + "end"`,
`"start" && (false + 1) * 2 || 3 + 4 * "hello" + 5 && 0`,
`(false || "test") * 5 || 6 + (a-- && "result") * 4`,
`"start" && (3 + 2) * "test" + 5 || 4 * (false + 1) && "hello"`,
`1 + 2 * "end" || (false + 3) && "result" * 4 + a--`,
`(false && a--) || 4 * (3 + 2) && "start" + 5`,
`3 + 2 * (true + 5) && "value" + 1 || (++a + 2) + "test"`,
`(false || 1) + "test" && 5 + (3 * a--) || "end" + 2`,
`(2 * a-- + 4) && "test" || 3 + "hello" && (false + 1) * 5`,
`0 + "result" && (3 + 1) * 2 || (false + a--) * "end"`,
`(false || 1) * "test" && 4 || (true + 2) * "hello" + a--`,
`(2 * 3) + "result" && 4 * (a-- + 1) || "start" + 2 + "end"`,
`32 && true - ++a && " " || "true"`,
`(5 + 2) * (a-- + 1) || "start" + (++a + "end") * 3`,
`(++a && 3) * "test" || 4 + "start" * (a-- + "result")`,
`3 + "value" * (++a + 1) || (a-- && "start") + "end"`,
`(a-- + 2) * "result" || (false && 5) * "test" + 4`,
`"start" + 5 * (a-- + "test") || (false + 2) * "value"`,
`4 * (a-- + 1) + "test" || (++a + 3) * "start" + 5`,
`(3 * "test" + 1) || (++a && a--) * "result" || "value"`,
`(a-- + "start") * "result" || (false + 2) + "end" + 3`,
`5 * (a-- + 3) * "test" || (false && "start") + 2`,
`(a-- + "value") * "test" + 4 || (false + 2) * "end"`,
`3 + (++a + "result") || (a-- + 2) * "test" + 5`,
`"start" + (a-- + "test") * 3 || (false && 4) * "end" + 5`,
`(++a + 2) * "test" || "value" + (a-- + 3) * "result"`,
`5 * "end" + (a-- + 1) * "test" || "start" + (false && "result")`,
`"value" + 3 * (a-- + "test") || (false + 1) * "end"`,
`(++a + "test") * 2 || (a-- + 1) * "start" + "result"`,
`"start" + (a-- + 3) * "end" || (++a + "test") * 5`,
`2 * (a-- + 1) + "result" || (false && "start") * 3`,
`4 + (a-- + "test") * 5 || (false + 2) * "start"`,
`(a-- + 2) * "result" || (false && "end") + 3`,
`"test" + 2 * (a-- + 3) || (false && "start") + 4`,
`3 * (a-- + "value") || (false + 2) * "test"`,
`(a-- + "test") * 4 || (false + 1) * "result" + "start"`,
`(++a + 5) * "end" || (a-- + 2) * "result" + "start"`,
`(3 * "test") + (a-- + "start") || (false + 1) * "result"`
];

for(let i=0;i<exprs.length;i++){
  const r = evalExp(exprs[i], i+1);
  results.push(r);
}

window.results = results;
window.jsSource = '// Full script.js file — open the downloaded file to see the code';
