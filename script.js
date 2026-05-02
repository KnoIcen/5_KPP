function runStylesSteps() {
  let styles = ["Jazz", "Blues"];
  let lines = [];
  lines.push("1) старт: " + JSON.stringify(styles));

  styles.push("Rock-n-Roll");
  lines.push("2) після push Rock-n-Roll: " + JSON.stringify(styles));

  let mid = Math.floor(styles.length / 2);
  styles[mid] = "Classics";
  lines.push("3) серединний елемент -> Classics: " + JSON.stringify(styles));

  let removed = styles.shift();
  lines.push('4) shift(): забрано "' + removed + '": ' + JSON.stringify(styles));

  styles.unshift("Rap", "Reggae");
  lines.push("5) unshift Rap, Reggae: " + JSON.stringify(styles));

  return lines.join("\n");
}

function sumInput() {
  let nums = [];
  while (true) {
    let input = prompt("Число для суми (Enter / Скасувати / не число — кінець вводу)");
    if (input === null || input === "") break;
    let n = Number(input);
    if (Number.isNaN(n)) break;
    nums.push(n);
  }
  let sum = 0;
  for (let i = 0; i < nums.length; i++) sum += nums[i];
  return sum;
}

function getMaxSubSum(arr) {
  let best = 0;
  let cur = 0;
  for (let i = 0; i < arr.length; i++) {
    cur = Math.max(0, cur + arr[i]);
    best = Math.max(best, cur);
  }
  return best;
}

function showStaticDemo() {
  let parts = [];

  parts.push("--- Завдання 1: масив styles ---");
  parts.push(runStylesSteps());

  parts.push("");
  parts.push("--- Завдання 3: getMaxSubSum ---");
  let tests = [
    [-1, 2, 3, -9],
    [2, -1, 2, 3, -9],
    [-1, 2, 3, -9, 11],
    [-2, -1, 1, 2],
    [100, -9, 2, -3, 5],
    [1, 2, 3],
    [-1, -2, -3],
  ];
  for (let i = 0; i < tests.length; i++) {
    let a = tests[i];
    parts.push("getMaxSubSum(" + JSON.stringify(a) + ") -> " + getMaxSubSum(a));
  }

  parts.push("");
  parts.push('Завдання 2: натисни "Ввести числа (prompt)" — сума покажеться alert.');

  document.getElementById("out").textContent = parts.join("\n");
}

function showTimeAndRefresh() {
  document.getElementById("stamp").textContent =
    "Оновлено: " +
    new Date().toLocaleString("uk-UA", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  showStaticDemo();
}

function runSumInput() {
  let s = sumInput();
  alert("Сума введених чисел: " + s);
  showTimeAndRefresh();
}

function init() {
  document.getElementById("btn").addEventListener("click", showTimeAndRefresh);
  document.getElementById("sumBtn").addEventListener("click", runSumInput);
  showTimeAndRefresh();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
