// ここにコードを書きながら確認しましょう！

function showLength(value: string | number) {
  if (typeof value === 'string') {
    // このブロックの中では、valueはstring型として扱われる
    console.log(value.length);
  } else {
    // このブロックの中では、valueはnumber型として扱われる
    console.log(value.toFixed(1));
  }
}

showLength('hello'); // 5
showLength(3.14);    // 3.1







// 練習問題
// 問題 1
function describeValue(value: string | number | null): string {
  if (value === null) {
    return '値がありません'
  }else if (typeof value === 'string') {
    return `文字列: ${value}`
  } else {
    return `数値: ${value}`
  }
}

console.log(describeValue('hello'));
console.log(describeValue(42));
console.log(describeValue(null));

// 問題 2
function displayMessage(value: Error | string): void {
  if (value instanceof Error) {
    console.log(`エラー: ${value.message}`)
  } else {
    console.log(`メッセージ: ${value}`)
  }
}

displayMessage(new Error('接続に失敗しました'));
displayMessage('処理が完了しました');
