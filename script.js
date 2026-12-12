
"use strict";

const ids = ["lcdGames", "dataNow", "data1", "data2", "data3"];

function getInputValues() {
  const read = id => {
    const raw = document.getElementById(id).value;
    if (raw.trim() === "") return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
  };

  return {
    lcdGames: read(ids[0]),
    dataGames: ids.slice(1).map(read)
  };
}

function judge(input) {
  const lcd = input.lcdGames;
  const [current, previous, twoBack, threeBack] = input.dataGames;
  const has = (...values) => values.every(Number.isFinite);

  if (!has(lcd, current)) return "不明";


  // =====================================
  // 液晶G数 ＜ 現在
  // =====================================

  if (lcd < current) {

    const diff = current - lcd;

    // 駆け抜け後ではない濃厚：条件①
    if (diff >= 41) {
      return "駆け抜け後ではない濃厚";
    }

    if (has(previous, twoBack) && previous <= 35) {

      // 駆け抜け後濃厚：条件①
      if (diff <= 32 && twoBack >= 185) {
        return "駆け抜け後濃厚";
      }

      // 駆け抜け後の期待度大：条件①
      if (diff >= 33 && diff <= 40 && twoBack >= 185) {
        return "駆け抜け後の期待度大";
      }

      // 駆け抜け後ではない可能性大：条件①
      if (diff <= 40 && twoBack >= 41 && twoBack <= 184) {
        return "駆け抜け後ではない可能性大";
      }

      // 駆け抜け後ではない濃厚：条件②
      if (diff <= 40 && previous >= 21 && twoBack <= 40) {
        return "駆け抜け後ではない濃厚";
      }
    }

    if (
      has(previous, twoBack, threeBack) &&
      previous <= 20 &&
      twoBack <= 35 &&
      threeBack >= 185
    ) {

      // 駆け抜け後濃厚：条件③
      if (diff <= 32) {
        return "駆け抜け後濃厚";
      }

      // 駆け抜け後の期待度大：条件③
      if (diff >= 33 && diff <= 40) {
        return "駆け抜け後の期待度大";
      }
    }
  }


  // =====================================
  // 液晶G数 ＞ 現在
  // =====================================

  if (lcd > current && has(previous, threeBack)) {

    const diff = current + previous - lcd - 13;

    if (has(twoBack) && twoBack <= 35) {

      // 駆け抜け後濃厚：条件②
      if (diff <= 32 && threeBack >= 185) {
        return "駆け抜け後濃厚";
      }

      // 駆け抜け後の期待度大：条件②
      if (diff >= 33 && diff <= 40 && threeBack >= 185) {
        return "駆け抜け後の期待度大";
      }

      // 駆け抜け後ではない可能性大：条件②
      if (diff <= 40 && threeBack >= 41 && threeBack <= 184) {
        return "駆け抜け後ではない可能性大";
      }
    }

    // 駆け抜け後ではない濃厚：条件③
    if (
      diff <= 40 &&
      previous >= 21 &&
      previous <= 35 &&
      threeBack <= 40
    ) {
      return "駆け抜け後ではない濃厚";
    }
  }


  // いずれにも該当しない場合
  return "不明";
}


// =====================================
// 判別結果に応じた表示スタイル
// =====================================

const states = {
  "駆け抜け後濃厚": "yes",
  "駆け抜け後の期待度大": "likely-yes",
  "駆け抜け後ではない可能性大": "likely-no",
  "駆け抜け後ではない濃厚": "no",
  "不明": "unknown"
};


// =====================================
// 判別結果の自動更新
// =====================================

function updateResult() {
  const result = judge(getInputValues());
  const output = document.getElementById("result");

  output.textContent = result;
  output.dataset.state = states[result];
}


// =====================================
// 初期化
// =====================================

function initializeTool() {
  ids.forEach(id => {
    document.getElementById(id)
      .addEventListener("input", updateResult);
  });

  updateResult();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeTool);
} else {
  initializeTool();
}
