let balls = [];
let damagedBallIndex = -1;
let damagedType = "";
let comparisonCount = 0;

function generateBalls() {
  const n = parseInt(document.getElementById("numBalls").value);
  const damagedInput = parseInt(document.getElementById("damagedIndex").value);
  damagedType = document.getElementById("damageType").value;

  const logBox = document.getElementById("logBox");
  const resultBox = document.getElementById("resultBox");
  const comparisonResult = document.getElementById("comparisonResult");
  const leftPan = document.getElementById("leftPan");
  const rightPan = document.getElementById("rightPan");

  logBox.innerHTML = "";
  resultBox.innerHTML = "Balls generated successfully. Now click <b>Run Brute Force</b>.";
  comparisonResult.innerText = "No comparison yet.";
  leftPan.innerHTML = "";
  rightPan.innerHTML = "";

  if (n < 3) {
    resultBox.innerHTML = "<span class='error'>Please enter at least 3 balls.</span>";
    return;
  }

  if (damagedInput < 1 || damagedInput > n) {
    resultBox.innerHTML = `<span class='error'>Damaged ball position must be between 1 and ${n}.</span>`;
    return;
  }

  balls = [];
  damagedBallIndex = damagedInput - 1;
  comparisonCount = 0;

  for (let i = 0; i < n; i++) {
    let weight = 10;
    if (i === damagedBallIndex) {
      weight = damagedType === "heavier" ? 11 : 9;
    }
    balls.push({
      id: i + 1,
      weight: weight
    });
  }

  displayBalls(false);
}

function displayBalls(showDamaged = false, highlightIndex = -1) {
  const container = document.getElementById("ballsContainer");
  container.innerHTML = "";

  balls.forEach((ball, index) => {
    const div = document.createElement("div");
    div.className = "ball normal";

    if (showDamaged && index === damagedBallIndex) {
      div.classList.add("damaged");
    }

    if (index === highlightIndex) {
      div.classList.add("highlight");
    }

    div.innerHTML = `Ball ${ball.id}`;
    container.appendChild(div);
  });
}

function addLog(message) {
  const logBox = document.getElementById("logBox");
  const logItem = document.createElement("div");
  logItem.className = "log-item";
  logItem.innerHTML = message;
  logBox.appendChild(logItem);
  logBox.scrollTop = logBox.scrollHeight;
}

function compareBalls(index1, index2) {
  comparisonCount++;

  const ball1 = balls[index1];
  const ball2 = balls[index2];

  document.getElementById("leftPan").innerHTML = `<div class="ball">Ball ${ball1.id}</div>`;
  document.getElementById("rightPan").innerHTML = `<div class="ball">Ball ${ball2.id}</div>`;

  if (ball1.weight === ball2.weight) {
    document.getElementById("comparisonResult").innerText =
      `Comparison ${comparisonCount}: Ball ${ball1.id} = Ball ${ball2.id} (Equal)`;
    return "equal";
  } else if (ball1.weight > ball2.weight) {
    document.getElementById("comparisonResult").innerText =
      `Comparison ${comparisonCount}: Ball ${ball1.id} > Ball ${ball2.id}`;
    return "left_heavier";
  } else {
    document.getElementById("comparisonResult").innerText =
      `Comparison ${comparisonCount}: Ball ${ball1.id} < Ball ${ball2.id}`;
    return "right_heavier";
  }
}

function runBruteForce() {
  const resultBox = document.getElementById("resultBox");
  const n = balls.length;

  if (n === 0) {
    resultBox.innerHTML = "<span class='error'>Please generate the balls first.</span>";
    return;
  }

  document.getElementById("logBox").innerHTML = "";
  comparisonCount = 0;
  displayBalls(false);

  addLog("Step 1: Start brute force checking by comparing Ball 1 with every other ball.");

  let found = false;
  let defectiveBall = -1;
  let detectedType = "";

  for (let i = 1; i < n; i++) {
    let result = compareBalls(0, i);

    if (result === "equal") {
      addLog(`Compare Ball 1 with Ball ${i + 1} → Equal. Both appear normal.`);
    } else {
      addLog(`Compare Ball 1 with Ball ${i + 1} → Not Equal. One of them is defective.`);
      let normalIndex = -1;

      for (let j = 1; j < n; j++) {
        if (j !== i) {
          let confirm = compareBalls(0, j);
          addLog(`Confirm by comparing Ball 1 with Ball ${j + 1}.`);

          if (confirm === "equal") {
            normalIndex = j;
            addLog(`Ball 1 and Ball ${j + 1} are equal, so Ball 1 is normal.`);
            defectiveBall = i;
            break;
          }
        }
      }

      if (defectiveBall === -1) {
        defectiveBall = 0;
        addLog(`Since Ball 1 differs from others repeatedly, Ball 1 is defective.`);
      }

      detectedType = balls[defectiveBall].weight > 10 ? "Heavier" : "Lighter";
      found = true;
      break;
    }
  }

  if (!found) {
    resultBox.innerHTML = `
      <span class="warning">All compared balls are equal.</span><br>
      In this simulation, no mismatch was found during brute force comparison.
    `;
    displayBalls(true);
    return;
  }

  displayBalls(true, defectiveBall);

  resultBox.innerHTML = `
    <span class="success">Damaged Ball Found Successfully!</span><br><br>
    <b>Damaged Ball:</b> Ball ${balls[defectiveBall].id}<br>
    <b>Type:</b> ${detectedType}<br>
    <b>Total Comparisons:</b> ${comparisonCount}<br>
    <b>Algorithm Used:</b> Brute Force<br>
    <b>Worst Case Time Complexity:</b> O(n)<br>
    <b>Space Complexity:</b> O(1)
  `;

  addLog(`<b>Final Result:</b> Ball ${balls[defectiveBall].id} is the damaged ball and it is <b>${detectedType}</b>.`);
}

function randomSetup() {
  const n = parseInt(document.getElementById("numBalls").value);

  if (n < 3) {
    document.getElementById("resultBox").innerHTML =
      "<span class='error'>Please enter at least 3 balls.</span>";
    return;
  }

  const randomIndex = Math.floor(Math.random() * n) + 1;
  const randomType = Math.random() < 0.5 ? "heavier" : "lighter";

  document.getElementById("damagedIndex").value = randomIndex;
  document.getElementById("damageType").value = randomType;

  generateBalls();
}

function resetProject() {
  document.getElementById("numBalls").value = 8;
  document.getElementById("damagedIndex").value = 5;
  document.getElementById("damageType").value = "heavier";
  document.getElementById("ballsContainer").innerHTML = "";
  document.getElementById("leftPan").innerHTML = "";
  document.getElementById("rightPan").innerHTML = "";
  document.getElementById("comparisonResult").innerText = "No comparison yet.";
  document.getElementById("logBox").innerHTML = "";
  document.getElementById("resultBox").innerHTML =
    "Click <b>Generate Balls</b> and then <b>Run Brute Force</b>.";
  balls = [];
  damagedBallIndex = -1;
  damagedType = "";
  comparisonCount = 0;
}