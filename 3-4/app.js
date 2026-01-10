// TODO: 数値の配列を用意（任意の値でOK）
const nums = [10, 20, 5, 30, 15]; // 例: [12, 5, 33, 18, 27]

// TODO: for または while を使い、合計・平均を算出して Console 出力
// TODO: 同配列から最小値・最大値を算出して Console 出力
let sum = 0;
let min = nums[0];
let max = nums[0];

for (let i = 0; i < nums.length; i++) {
    const value = nums[i];
    sum += value;
    if (value < min) {
        min = value;
    }
    if (value > max) {
        max = value;
    }
}
// TODO: 一時変数の「初期化位置」「更新順序」の意図をコメントで説明
const average = sum / nums.length;
// TODO: do...while が適する場面を1行コメントで示す（例：最低1回は実行したい入力確認など）
console.log("合計:", sum);
console.log("平均:", average);
console.log("最小値:", min);
console.log("最大値:", max);