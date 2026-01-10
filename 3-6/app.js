// ===== 要素取得 =====
const root = document.getElementById('modal-root');
const openBtn = document.getElementById('open');
const closeBtn = document.getElementById('close');
const overlay = root.querySelector('.overlay');
const modal = root.querySelector('.modal');

// ===== モーダル制御 =====
function openModal() {
  root.classList.add('is-open');
  root.setAttribute('aria-hidden', 'false');

  // アクセシビリティ：モーダル内へフォーカス
  closeBtn.focus();
}

function closeModal() {
  root.classList.remove('is-open');
  root.setAttribute('aria-hidden', 'true');

  // 開いたボタンにフォーカスを戻す
  openBtn.focus();
}
// preventDefault:
// 今回は form 送信やリンク遷移がないため不要

// stopPropagation:
// モーダル内部クリックが背景（overlay）の click に伝播し、
// 意図せず閉じるのを防ぐために使用

// ===== イベント登録 =====

// 開く
openBtn.addEventListener('click', openModal);

// 閉じるボタン
closeBtn.addEventListener('click', closeModal);

// 背景クリック
overlay.addEventListener('click', closeModal);

// Escキー
document.addEventListener('keyup', (e) => {
  if (e.key === 'Escape' && root.classList.contains('is-open')) {
    closeModal();
  }
});

// モーダル内部クリックが背景に伝播しないようにする
modal.addEventListener('click', (e) => {
  e.stopPropagation();
});
