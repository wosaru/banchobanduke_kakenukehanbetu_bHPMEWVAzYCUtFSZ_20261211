
"use strict";

const ids = ["lcdGames", "dataNow", "data1", "data2", "data3"];

function getInputValues() {
  const read = id => {
    const raw = document.getElementById(id).value;
    if (raw.trim() === "") return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
  };
  return { lcdGames: read(ids[0]), dataGames: ids.slice(1).map(read) };
}

function judge(input) {
  const lcd = input.lcdGames;
  const [current, previous, twoBack, threeBack] = input.dataGames;
  const has = (...values) => values.every(Number.isFinite);

  if (!has(lcd, current)) return "不明";

  if (lcd < current) {
    const diff = current - lcd;

    // 駆け抜け後ではない濃厚：条件①
    if (diff >= 41) return "駆け抜け後ではない濃厚";

    // 今回追加する条件③
    if (
      has(previous, twoBack, threeBack) &&
      previous <= 20 &&
      twoBack <= 35 &&
      threeBack >= 185
    ) {
      // 駆け抜け後濃厚：条件③
      if (diff <= 40 && previous >= 21 && twoBack <= 40) return "駆け抜け後ではない濃厚";

      // 駆け抜け後の期待度大：条件③
      if (diff >= 33 && diff <= 40) return "駆け抜け後の期待度大";
    }

    // 既存の判別条件
    if (has(previous, twoBack) && previous <= 35) {
      if (diff <= 32 && twoBack >= 185) return "駆け抜け後濃厚";
      if (diff >= 33 && diff <= 40 && twoBack >= 185) return "駆け抜け後の期待度大";
      if (diff <= 40 && twoBack >= 41 && twoBack <= 184) return "駆け抜け後ではない可能性大";
      if (diff <= 40 && twoBack <= 40) return "駆け抜け後ではない濃厚";
    }
  }

  if (lcd > current && has(previous, twoBack, threeBack)) {
    const diff = current + previous - lcd - 13;

    if (twoBack <= 35) {
      if (diff <= 32 && threeBack >= 185) return "駆け抜け後濃厚";
      if (diff >= 33 && diff <= 40 && threeBack >= 185) return "駆け抜け後の期待度大";
      if (diff <= 40 && threeBack >= 41 && threeBack <= 184) return "駆け抜け後ではない可能性大";
      if (diff <= 40 && threeBack <= 40) return "駆け抜け後ではない濃厚";
    }
  }

  return "不明";
}

const states = {
  "駆け抜け後濃厚": "yes",
  "駆け抜け後の期待度大": "likely-yes",
  "駆け抜け後ではない可能性大": "likely-no",
  "駆け抜け後ではない濃厚": "no",
  "不明": "unknown"
};

function updateResult() {
  const result = judge(getInputValues());
  const output = document.getElementById("result");
  output.textContent = result;
  output.dataset.state = states[result];
}

function initializeTool() {
  ids.forEach(id => document.getElementById(id).addEventListener("input", updateResult));
  updateResult();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initializeTool);
else initializeTool();
