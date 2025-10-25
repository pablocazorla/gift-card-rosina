import { WIDTH, HEIGHT, INPUT } from "./constants";
import storage from "./storage";

class Card {
  constructor() {
    this.canvas = document.getElementById("canvas");
    this.canvas.width = WIDTH;
    this.canvas.height = HEIGHT;
    this.ctx = this.canvas.getContext("2d");
    this.ctx.textAlign = "center";
    this.ctx.textBaseline = "middle";
    this.ctx.fillStyle = "#FFFFFF";
    //
    this.bg = new Image();
    this.bg.src = "/images/bg.png";
    //

    const dataSaved = storage.getData();
    this.username = dataSaved.username;
    this.product = dataSaved.product;
    this.date = dataSaved.date;
    //
    this.width_2 = WIDTH / 2;
    this.width_p = WIDTH / 100;
    this.height_p = HEIGHT / 100;
    //
    const d = new Date();
    var dd = String(d.getDate()).padStart(2, "0");
    var mm = String(d.getMonth() + 1).padStart(2, "0"); //January is 0!
    var yyyy = d.getFullYear();
    this.today = yyyy + "-" + mm + "-" + dd;
    //
    this.setupInputs();
    this.setupButtons();
    this.init();
  }
  setupInputs() {
    this.usernameInput = document.getElementById("usernameInput");
    this.productInput = document.getElementById("productInput");
    this.dateInput = document.getElementById("dateInput");
    //
    this.usernameInput.setAttribute("value", this.username);
    this.productInput.setAttribute("value", this.product);
    this.dateInput.setAttribute("value", this.date);
    //
    this.usernameInput.style.top = `${INPUT.username.y_percent}%`;
    //this.usernameInput.style.height = `${INPUT.username.lh_percent}%`;
    //
    this.productInput.style.top = `${INPUT.product.y_percent}%`;
    //this.productInput.style.height = `${INPUT.product.lh_percent}%`;
    //
    this.dateInput.style.top = `${INPUT.date.y_percent}%`;
    // this.dateInput.style.height = `${INPUT.date.lh_percent}%`;

    this.dateInput.setAttribute("min", this.today);

    const onResize = () => {
      const width = this.canvas.getBoundingClientRect().width;
      const width_p = width / 100; //  (width / WIDTH);
      //
      this.usernameInput.style.fontSize = `${
        width_p * INPUT.username.fz_percent
      }px`;
      this.usernameInput.style.lineHeight = `${
        width_p * INPUT.username.lh_percent
      }px`;
      //
      this.productInput.style.fontSize = `${
        width_p * INPUT.product.fz_percent
      }px`;
      this.productInput.style.lineHeight = `${
        width_p * INPUT.product.lh_percent
      }px`;
      //
      this.dateInput.style.fontSize = `${width_p * INPUT.date.fz_percent}px`;
      this.dateInput.style.lineHeight = `${width_p * INPUT.date.lh_percent}px`;
    };

    onResize();

    window.addEventListener("resize", onResize);
    //
    this.usernameInput.addEventListener("change", (e) => {
      this.username = e.target.value;
    });
    //
    this.productInput.addEventListener("change", (e) => {
      this.product = e.target.value;
    });
    //
    this.dateInput.addEventListener("change", (e) => {
      this.date = e.target.value;
    });
    // storage
    this.usernameInput.addEventListener("blur", (e) => {
      this.saveStorage();
    });
    //
    this.productInput.addEventListener("blur", (e) => {
      this.saveStorage();
    });
    //
    this.dateInput.addEventListener("blur", (e) => {
      this.saveStorage();
    });
  }
  setupButtons() {
    const downloadBtn = document.getElementById("downloadBtn");
    downloadBtn.addEventListener("click", () => {
      this.download();
    });
    //
    const shareBtn = document.getElementById("shareBtn");
    shareBtn.addEventListener("click", () => {
      this.shareCard();
    });
  }
  init() {
    const render = () => {
      this.draw();

      window.requestAnimationFrame(render);
    };
    render();
  }
  saveStorage() {
    const { username, product, date } = this;
    storage.saveData({
      username,
      product,
      date,
    });
  }
  draw() {
    const { ctx, bg, username, product, date, width_2, height_p } = this;
    ctx.drawImage(bg, 0, 0);
    //
    // ctx.fillStyle = "#0000FF99";
    // ctx.fillRect(
    //   0,
    //   height_p * INPUT.username.y_percent,
    //   WIDTH,
    //   height_p * INPUT.username.lh_percent
    // );
    // ctx.fillRect(
    //   0,
    //   height_p * INPUT.product.y_percent,
    //   WIDTH,
    //   height_p * INPUT.product.lh_percent
    // );
    // ctx.fillRect(
    //   0,
    //   height_p * INPUT.date.y_percent,
    //   WIDTH,
    //   height_p * INPUT.date.lh_percent
    // );
    // ctx.fillStyle = "#FFFFFF";

    //
    ctx.font = `italic ${height_p * INPUT.username.fz_percent}px Montserrat`;
    ctx.fillText(
      username,
      width_2,
      height_p * INPUT.username.y_percent +
        0.5 * (height_p * INPUT.username.lh_percent)
    );
    //
    ctx.font = `bold ${height_p * INPUT.product.fz_percent}px Montserrat`;
    ctx.fillText(
      product,
      width_2,
      height_p * INPUT.product.y_percent +
        0.5 * (height_p * INPUT.product.lh_percent)
    );
    //

    const d = new Date(date + "T00:00:00");
    ctx.font = `bold ${height_p * INPUT.date.fz_percent}px Montserrat`;
    ctx.fillText(
      new Intl.DateTimeFormat("es-AR", { timeZone: "America/Mendoza" }).format(
        d
      ),
      width_2,
      height_p * INPUT.date.y_percent + 0.5 * (height_p * INPUT.date.lh_percent)
    );
  }

  download() {
    const { canvas, username, product } = this;
    const link = document.createElement("a");
    link.download = encodeURI(`GifCard-${username}-${product}.png`);
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  async shareCard() {
    const { canvas, username, product } = this;
    const dataUrl = canvas.toDataURL("image/png");
    const name = encodeURI(`GifCard-${username}-${product}.png`);
    const blob = await (await fetch(dataUrl)).blob(); // Convert data URL to Blob

    const filesArray = [
      new File([blob], name, {
        type: blob.type,
        lastModified: new Date().getTime(),
      }),
    ];

    if (navigator.canShare && navigator.canShare({ files: filesArray })) {
      try {
        await navigator.share({
          files: filesArray,
          title: "Rosina Peluquería Gift Card",
          text: `${username} te regala esta gift card para que disfrutes: ${product}.`,
        });
      } catch (error) {
        console.error("Error sharing canvas:", error);
      }
    } else {
      console.log("Web Share API not supported or cannot share files.");
      // Provide a fallback, e.g., download option
    }
  }
}

export default Card;
