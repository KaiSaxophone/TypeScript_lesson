import { sendMessage } from './chat.js';

// ここにコードを書きながら確認しましょう！

const textInput = document.getElementById('text-input');

if (textInput) {
  textInput.addEventListener('input', (event: Event) => {
    if (event.target instanceof HTMLInputElement)
    console.log(event.target.value); // コンパイルエラー: event.targetはEventTarget | null型
  });
}








// 練習問題
// 問題 1
// 送信ボタンがクリックされた時、メッセージを送れるようにしてください。
// 条件は以下の通りです。

// メッセージの送信にはsendMessage関数を使用すること
// addEventListenerの第二引数の関数に適切なイベント型を指定すること
const sendButtonEL = document.getElementById('send-btn');
if (sendButtonEL) {
  const sendButton = sendButtonEL as HTMLButtonElement
  sendButton.addEventListener('click', (event: MouseEvent) => {
    sendMessage()
  })
}

// 問題 2
// チャット入力欄に文字を入力するたびに、送信ボタンの活性・非活性を切り替えてください。
// （文字の入力がある場合は活性、ない場合は非活性）
// 条件は以下の通りです。

// instanceofを使ってevent.targetの型を絞り込むこと
const messageInputEL = document.getElementById('message-input');
if (messageInputEL && sendButtonEL) {
  const messageInput = messageInputEL as HTMLInputElement
  const sendButton = sendButtonEL as HTMLButtonElement
  messageInput.addEventListener('input', (event: InputEvent) => {
    if (event.target instanceof HTMLInputElement && event.target.value) {
      sendButton.disabled = false
    } else {
      sendButton.disabled = true
    }
  });
}