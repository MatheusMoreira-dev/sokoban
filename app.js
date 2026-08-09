const e = { bricks: "./bricks.svg", grass: "./grass.svg" };

class MapLevel {
  constructor() {
    /** @type {HTMLCanvasElement} */
    this.elementHTML = document.getElementById("map-level");

    /** @type {CanvasRenderingContext2D} */
    this.ctx = this.elementHTML.getContext("2d");

    this.matrizElementos = [
      [
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
      ],
      [
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
      ],
      [
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
      ],
      [
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
      ],
      [
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
      ],
      [
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
      ],
      [
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
      ],
      [
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
      ],
      [
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
        e.grass,
      ],
    ];
  }

  draw(i, j) {
    const svg = this.matrizElementos[i][j];
    const imgSvg = new Image();

    imgSvg.src = svg;
    imgSvg.onload = () => {
      const xInicial = j * 16;
      const yInicial = i * 16;

      this.ctx.drawImage(imgSvg, xInicial, yInicial, 16, 16);
    };
  }

  updateGrid(urlSVG, i, j) {
    this.matrizElementos[i][j] = urlSVG;
    this.draw(i, j);
  }

  insert(urlSVG, initRow, initCol, numRows, numCols) {
    for (let i = initRow; i < numRows + initRow; i++) {
      for (let j = initCol; j < numCols + initCol; j++) {
        this.updateGrid(urlSVG, i, j);
      }
    }
  }

  render() {
    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 9; j++) {
        this.draw(i, j);
      }
    }
  }
}

class Player {
  constructor() {
    this.elementHTML = document.createElement("img");
    this.elementHTML.id = "player";

    this.elementHTML.src = e.bricks;
  }

  allowMoveRight() {}

  allowMoveLeft() {}

  allowMoveUp() {}

  allowMoveDown() {}

  allowMove() {}

  render() {
    this.allowMove();
    return this.elementHTML;
  }
}

class Game {
  constructor() {
    this.mapLevel = new MapLevel();
  }

  render() {
    this.mapLevel.render();
  }
}

const g = new MapLevel();
g.insert(e.bricks, 0, 0, 1, 9);
g.insert(e.bricks, 8, 0, 1, 9);
g.insert(e.bricks, 1, 8, 7, 1);
g.insert(e.bricks, 1, 0, 7, 1);
g.render();
