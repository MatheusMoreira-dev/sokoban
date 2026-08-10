class Canvas {
  constructor(id) {
    /** @type {HTMLCanvasElement} */
    this.elementHTML = document.getElementById(id);

    /** @type {CanvasRenderingContext2D} */
    this.ctx = this.elementHTML.getContext("2d");
  }

  draw(imgUrl, initRow, initCol) {
    const imgSvg = new Image();

    imgSvg.src = imgUrl;

    imgSvg.onload = () => {
      const w = imgSvg.width;
      const h = imgSvg.height;

      this.ctx.drawImage(imgSvg, initRow * w, initCol * h, w, h);
    };
  }

  insert(imgUrl, initRow, initCol, numRows, numCols) {
    for (let i = initRow; i < numRows + initRow; i++) {
      for (let j = initCol; j < numCols + initCol; j++) {
        this.draw(imgUrl, i, j);
      }
    }
  }
}

class MapLevel extends Canvas {
  constructor() {
    super("map-level");
    this.matrizElementos = [
      [
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
      ],
      [
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
      ],
      [
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
      ],
      [
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
      ],
      [
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
      ],
      [
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
      ],
      [
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
      ],
      [
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
      ],
      [
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
        textures.desert,
      ],
    ];
  }

  draw(urlSVG, i, j) {
    this.matrizElementos[i][j] = urlSVG;
    super.draw(urlSVG, i, j);
  }

  render() {
    const numRows = this.matrizElementos.length;
    const numCols = this.matrizElementos[0].length;

    for (let i = 0; i < numRows; i++) {
      for (let j = 0; j < numCols; j++) {
        this.draw(this.matrizElementos[i][j], i, j);
      }
    }
  }
}

class Player extends Canvas {
  constructor() {
    super("player");
  }

  allowMoveRight() {}

  allowMoveLeft() {}

  allowMoveUp() {}

  allowMoveDown() {}

  allowMove() {}

  render() {
    super.draw(textures.player, 0, 0);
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
new Player().render();
g.render();

g.insert(textures.bricks, 0, 0, 1, 9);
g.insert(textures.bricks, 8, 0, 1, 9);
g.insert(textures.bricks, 1, 8, 7, 1);
g.insert(textures.bricks, 1, 0, 7, 1);
