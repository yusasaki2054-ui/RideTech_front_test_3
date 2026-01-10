let num = 10;
console.log(typeof num);
// TODO: let / const を使い分けて、以下を各1つずつ宣言
const str = "Hello";
console.log(typeof str);

let isopen = true;
console.log(typeof isopen);

const empty = null;
console.log(typeof empty);

let undef;
console.log(typeof undef);

const arr = [1, 2, 3];
console.log(typeof arr);
console.log(Array.isArray(arr));

const user = { name: "Taro", score: 80 };
console.log(typeof user);

user.score = 90;
console.log(user);
// 数値 / 文字列 / 真偽値 / null / undefined / 配列 / オブジェクト

// TODO: 実行前に「予想される型」をコメントで書く

// TODO: typeof（配列は Array.isArray も）で実測結果を Console 出力

// TODO: const で宣言したオブジェクトの『プロパティ変更』を行い、
//      変更できる理由（再代入とプロパティ変更の違い）をコメントで説明