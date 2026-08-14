class Canvas {
  constructor(width, height) {
    /** @type {HTMLCanvasElement} */
    this.elementHTML = document.createElement("canvas");

    this.elementHTML.width = width;
    this.elementHTML.height = height;

    /** @type {CanvasRenderingContext2D} */
    this.ctx = this.elementHTML.getContext("2d");
  }

  draw(/** @type {Texture16} */ texture, initX, initY) {
    const img = texture.get();
    this.ctx.drawImage(img, initX, initY);
  }
}

class Grid extends Canvas {
  constructor(totalRows, totalCols, pixelsGrid) {
    this.totalRows = totalRows;
    this.totalCols = totalCols;
    this.pixelsGrid = pixelsGrid;

    super(totalCols * pixelsGrid, totalRows * pixelsGrid);
  }

  set(/** @type {Texture16} */ texture, initCol, initRow) {
    super.draw(
      texture,
      initCol * this.pixelsGrid,
      this.initRow * this.pixelsGrid,
    );
  }

  repeat(/** @type {Texture16} */ texture, initRow, initCol, numRows, numCols) {
    for (let i = initRow; i < numRows + initRow; i++) {
      for (let j = initCol; j < numCols + initCol; j++) {
        this.set(texture, i, j);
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
    //this.player;
  }

  async render() {
    try {
      await preloadTextures();

      const g = new MapLevel();
      new Player().render();
      g.render();

      g.repeat(textures.bricks, 0, 0, 1, 9);
      g.repeat(textures.bricks, 8, 0, 1, 9);
      g.repeat(textures.bricks, 1, 8, 7, 1);
      g.repeat(textures.bricks, 1, 0, 7, 1);
    } catch (err) {
      console.log(err);
    }
  }

  start() {}
}

new Game().render();
