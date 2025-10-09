function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

window.PageContent = class {
  async blink(_event, el) {
    await sleep(randInt(2000, 12000));
    el.src = "/images/closed.jpg";
    await sleep(100);
    el.src = "/images/open.jpg";
    this.api.forward(null, "blink");
  }
};
