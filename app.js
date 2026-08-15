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

  render() {
    return this.elementHTML;
  }
}

class Grid extends Canvas {
  constructor(totalRows, totalCols, pxByCell) {
    super(totalCols * pxByCell, totalRows * pxByCell);

    this.totalRows = totalRows;
    this.totalCols = totalCols;
    this.pxByCell = pxByCell;

    this.matrix = Array.from({ length: totalRows }, () =>
      Array(totalCols).fill(null),
    );
  }

  put(/** @type {Texture16} */ texture, initCol, initRow) {
    this.matrix[initRow][initCol] = texture;
    super.draw(texture, initCol * this.pxByCell, initRow * this.pxByCell);
  }

  get(initCol, initRow) {
    return this.matrix[initRow][initCol];
  }

  repeat(/** @type {Texture16} */ texture, initRow, initCol, numRows, numCols) {
    for (let i = initRow; i < numRows + initRow; i++) {
      for (let j = initCol; j < numCols + initCol; j++) {
        this.put(texture, i, j);
      }
    }
  }
}

class MapLevel {
  constructor() {
    this.elementHTML = document.createElement("div");
    this.elementHTML.classList.add("game-scale");

    /** @type {Object.<string, Grid>} */
    this.layers = {};
  }

  zLayer(num) {
    const z = String(num);
    let layer = this.layers[z];

    if (!layer) {
      layer = new Grid(9, 9, 16);
      layer.elementHTML.style.zIndex = z;
      this.layers[z] = layer;
    }

    return layer;
  }

  render() {
    const renderLayers = Object.values(this.layers).map((v) => v.render());

    this.elementHTML.append(...renderLayers);
    return this.elementHTML;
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

  async render() {
    try {
      await preloadTextures();

      const g = new MapLevel();

      g.zLayer(1).repeat(textures.bricks, 0, 0, 1, 9);
      g.zLayer(1).repeat(textures.bricks, 8, 0, 1, 9);
      g.zLayer(1).repeat(textures.bricks, 1, 8, 7, 1);
      g.zLayer(1).repeat(textures.bricks, 1, 0, 7, 1);
      g.zLayer(1).repeat(textures.desert, 1, 1, 7, 7);

      document.getElementById("game").append(g.render());
    } catch (err) {
      console.log(err);
    }
  }

  start() {}
}

new Game().render();
