// ここにコードを書きながら確認しましょう！









// 練習問題
// 問題 1
function setupForm() {
  const emailEl = document.getElementById('email-input');
  const startBtnEl = document.getElementById('start-btn');
  if (emailEl) {
    const emailInput = emailEl as HTMLInputElement

    if (emailInput.value && startBtnEl) {
      const startBtn = startBtnEl as HTMLButtonElement
      startBtn.removeAttribute('disabled')
    }
  }
}

setupForm();
