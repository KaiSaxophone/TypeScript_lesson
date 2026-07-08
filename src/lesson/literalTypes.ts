// ここにコードを書きながら確認しましょう！

type Size = 'small' | 'medium' | 'large';

function getLabel(size: Size): string {
  if (size === 'small') {
    return 'Sサイズ';
  } else if (size === 'medium') {
    return 'Mサイズ';
  } else {
    return 'Lサイズ';
  }
}

console.log(getLabel('small'));  // 'Sサイズ'
console.log(getLabel('medium')); // 'Mサイズ'

getLabel('xl'); // コンパイルエラー（Sizeに含まれない値）







// 練習問題
// 問題 1
type Status = 'success' | 'error' | 'loading'
const status1: Status = 'success';
const status2: Status = 'error';
const status3: Status = 'loading';

// 問題 2
// TrafficLight型を定義し、以下の関数getMessageの引数に型注釈をつけて、型エラーが発生しないようにしてください。
type TrafficLight = 'red' | 'yellow' | 'green'
const getMessage = (light: TrafficLight) => {
  if (light === 'red') {
    return '止まれ';
  } else if (light === 'yellow') {
    return '注意';
  } else {
    return '進め';
  }
};

console.log(getMessage('red'));
console.log(getMessage('green'));