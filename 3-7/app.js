const toasts = document.getElementById('toasts');
const addBtn = document.getElementById('add');

function createToast(message, ttl = 3000) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    
    toast.innerHTML = `
    <span>${message}</span>
    <button data-close>×</button>
  `;
    toasts.appendChild(toast);
    requestAnimationFrame(() => {
        toast.classList.add('is-show');
    });

    const timerId = setTimeout(() => {
        closeToast(toast);
    }, ttl);
    
    // タイマーIDをtoast要素に保存（手動で閉じた時にクリアするため）
    toast._timerId = timerId;
}// - .toast 要素を生成（innerHTML または要素組み立て）
// - 「閉じる」ボタン（.close）を含める
// - コンテナに append
// - 自動閉タイマー（ttl ms 後に hideToast）を設定

// TODO: hideToast(el) を実装
// - 既に閉じていれば何もしない
// - .hide を付けて退場アニメ開始
// - transitionend / animationend 後に el.remove()
// - 自動閉タイマーがあればクリア

// TODO: 「通知を追加」クリックで createToast を呼ぶ
// addBtn.addEventListener('click', () => createToast('通知メッセージ', 3000));
function closeToast(toast) {
    // 既に閉じていれば何もしない
    if (!toast.classList.contains('is-show') || toast.classList.contains('hide')) {
        return;
    }
    
    // 自動閉タイマーがあればクリア
    if (toast._timerId) {
        clearTimeout(toast._timerId);
        toast._timerId = null;
    }
    
    toast.classList.remove('is-show');
    toast.classList.add('hide');

    toast.addEventListener('transitionend', () => {
        toast.remove();
    }, { once: true });
}
addBtn.addEventListener('click', () => {
    createToast('新しい通知です', 3000);
});
toasts.addEventListener('click', (e) => {
    if (e.target.matches('[data-close]')) {
        const toast = e.target.closest('.toast');
        closeToast(toast);
    }
});

// TODO: イベントデリゲーション
// - 親 #toasts に1つだけ click リスナーを付け、event.target が .close ならそのトーストを閉じる

// メモ：preventDefault / stopPropagation は不要（必要ならコメントで理由記載）。