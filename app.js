/** @type {HTMLCanvasElement} */
const canvas = document.querySelector("#game canvas");

/** @type {CanvasRenderingContext2D} */
const ctx = canvas.getContext("2d");

// Pedaço do Mapa
class Tile {
  constructor(texture) {
    this.texture = texture;
  }

  getWidth() {}

  getHeight() {}
}

// Mapa do nível
class LevelMap {
  constructor(grid, tilesList) {
    this.grid = grid;
    this.tilesList = tilesList;
  }

  setMatrixLevel(matrixLevel) {
    this.matrixLevel = matrixLevel;
  }

  render() {
    let tile;
    const mtx = this.matrixLevel;
    const grd = this.grid;

    for (let i = 0; i < mtx.length; i++) {
      for (let j = 0; j < mtx[i].length; j++) {
        tile = mtx[i][j];

        // -1 indica vazio
        if (tile == -1) continue;

        // Uso da variável tile para salvar a textura do tile
        tile = this.tilesList[tile];

        grd.put(tile, i, j);
      }
    }
  }
}

// Classe de Grid para o Mapa
class Grid {
  constructor(ctx) {
    this.ctx = ctx;
  }

  put(tile, row, col) {
    const width = tile.getWidth();
    const height = tile.getHeight();

    const initX = row * width;
    const initY = col * height;

    ctx.drawImage(tile, initX, initY);
  }
}

// Classe do Player
class Player {
  constructor(ctx) {
    this.ctx = ctx;
  }
}

class Game {
  constructor() {
    this.elementHTML = document.getElementById("game");
    this.level = new Level();
    this.player = new Player(this.level);
  }

  setMap() {
    this.level.repeatTexture(textures.bricks, 0, 0, 1, 9);
    this.level.repeatTexture(textures.bricks, 8, 0, 1, 9);
    this.level.repeatTexture(textures.bricks, 1, 0, 7, 1);
    this.level.repeatTexture(textures.bricks, 1, 8, 8, 1);

    this.level.repeatTexture(textures.desert, 1, 1, 7, 7);

    this.elementHTML.append(this.level.render());
  }

  setPlayer() {
    this.player.render();
  }

  async render() {
    try {
      await this.loadTextures();

      this.setMap();
      this.setPlayer();
    } catch (err) {
      console.log(err);
    }
  }

  async loadTextures() {
    await preloadTextures();
  }
}

const g = new Game();

g.render();
