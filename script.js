let qrcode = null;

function generateQR() {
  const input = document.getElementById("qr-input").value.trim();
  const qrDiv = document.getElementById("qr-code");

  if (!input) {
    alert("Please enter some text or a URL!");
    return;
  }

  // clear old qr
  qrDiv.innerHTML = "";
  qrcode = null;

  qrcode = new QRCode(qrDiv, {
    text: input,
    width: 200,
    height: 200,
    colorDark: "#1a0033",
    colorLight: "#ffffff",
  });

  // add glow class after generated
  setTimeout(() => {
    qrDiv.classList.add("has-qr");
  }, 100);
}

function downloadQR() {
  const canvas = document.querySelector("#qr-code canvas");

  if (!canvas) {
    alert("Generate a QR code first!");
    return;
  }

  const link = document.createElement("a");
  link.href = canvas.toDataURL("image/png");
  link.download = "qrcode.png";
  link.click();
}
