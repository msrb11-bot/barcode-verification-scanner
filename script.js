const input = document.getElementById("barcodeInput");
const tableBody = document.getElementById("tableBody");

const totalScans = document.getElementById("totalScans");
const validScans = document.getElementById("validScans");
const invalidScans = document.getElementById("invalidScans");

const downloadBtn = document.getElementById("downloadBtn");

let scans = [];

input.addEventListener("keydown", function(event) {

  if (event.key === "Enter") {

    const barcode = input.value.trim();

    if (barcode === "") return;

    const time = new Date().toLocaleString();

    const status =
      barcode.length >= 8
      ? "VALID"
      : "INVALID";

    scans.push({
      barcode,
      time,
      status
    });

    renderTable();
    updateStats();

    input.value = "";
  }

});

function renderTable() {

  tableBody.innerHTML = "";

  scans.forEach((scan, index) => {

    const statusClass =
      scan.status === "VALID"
      ? "valid"
      : "invalid";

    tableBody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${scan.barcode}</td>
        <td>${scan.time}</td>
        <td class="${statusClass}">
          ${scan.status}
        </td>
      </tr>
    `;
  });

}

function updateStats() {

  totalScans.innerText = scans.length;

  const valid =
    scans.filter(s => s.status === "VALID").length;

  const invalid =
    scans.filter(s => s.status === "INVALID").length;

  validScans.innerText = valid;
  invalidScans.innerText = invalid;

}

downloadBtn.addEventListener("click", downloadReport);

function downloadReport() {

  let csv =
    "No,Barcode,Time,Status\n";

  scans.forEach((scan, index) => {

    csv +=
      `${index + 1},${scan.barcode},${scan.time},${scan.status}\n`;

  });

  const blob = new Blob([csv], {
    type: "text/csv"
  });

  const url =
    window.URL.createObjectURL(blob);

  const a =
    document.createElement("a");

  a.href = url;

  a.download =
    "verification_report.csv";

  a.click();

  window.URL.revokeObjectURL(url);

}