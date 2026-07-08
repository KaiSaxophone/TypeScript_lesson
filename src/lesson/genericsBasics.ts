// ここにコードを書きながら確認しましょう！

function test<T>(arg: T): T {
  return arg;
}

test<number>(1); //=> 1
test<string>("文字列"); //=> 文字列

//※ Genericsでも型推論ができるので、引数から型が明示的にわかる場合は省略が可能
test("文字列２"); //=> "文字列２"


// 配列を使ったジェネリクス
function makeArray<T>(val: T): T[] {
  return [val];
}

const strArray = makeArray('hello'); // string[]型
const numArray = makeArray(42);      // number[]型

console.log(strArray); // ['hello']
console.log(numArray); // [42]


// 複数の方引数
function makePair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}

const pair = makePair('hello', 42); // [string, number]型（タプル）

console.log(pair); // ['hello', 42]





// 練習問題
// 問題 1
// 第一引数で受け取った値がnullであれば第二引数の値を返し、nullでなければ第一引数の値を返す関数getOrDefaultを実装してください。
// stringにもnumberにも使えるよう汎用的に作ること。
function getOrDefault<T, U>(first: T, second: U): U | T {
  if (first !== null) {
    return first
  } else {
    return second
  }
}

console.log(getOrDefault('TypeScript', '名無し'));
console.log(getOrDefault(null, '名無し'));
console.log(getOrDefault(42, 0));
console.log(getOrDefault(null, 0));

// 問題 2
// nullが混在した配列を受け取り、nullを除いた配列を返す関数compactを実装してください。
// stringの配列にもnumberの配列にも使えるよう汎用的に作ること。
function compact<T>(array: (T | null)[]): T[] {
  return array.filter((item) => item !== null)
}

console.log(compact(['Alice', null, 'Bob', null, 'Carol']));
console.log(compact([1, null, 3, null, 5]));