//Quadro livre
class Canvas {
  constructor(width, height) {
    /** @type {HTMLCanvasElement} */
    this.elementHTML = document.createElement("canvas");

    this.elementHTML.width = width;
    this.elementHTML.height = height;

    /** @type {CanvasRenderingContext2D} */
    this.ctx = this.elementHTML.getContext("2d");
  }

  // Desenha na tela
  draw(/** @type {Texture16} */ texture, initX, initY) {
    const img = texture.get();

    this.ctx.drawImage(img, initX, initY);
  }

  // Retorna o elementoHTML
  render() {
    return this.elementHTML;
  }
}

//Grid com base no canvas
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

  // Insere uma textura em um célual do grid
  insertInCell(/** @type {Texture16} */ texture, col, row) {
    if (!texture) return;

    this.matrix[row][col] = texture;
    super.draw(texture, col * this.pxByCell, row * this.pxByCell);
  }

  // Retorna uma célula da matriz
  getMatrixCell(col, row) {
    return this.matrix[row][col];
  }

  // Repete uma mesma textura
  repeatTexture(
    /** @type {Texture16} */ texture,
    initRow,
    initCol,
    numRows,
    numCols,
  ) {
    for (let i = initRow; i < numRows + initRow; i++) {
      for (let j = initCol; j < numCols + initCol; j++) {
        this.insertInCell(texture, j, i);
      }
    }
  }

  // Preenche o grid com texturas de uma matriz
  fill(matrix = [], initRow = 0, initCol = 0) {
    const offsetRow = Math.min(this.totalRows, matrix.length);
    const offsetCol = Math.min(this.totalCols, matrix[0].length);

    let texture;

    for (let i = 0; i < offsetRow; i++) {
      for (let j = 0; j < offsetCol; j++) {
        texture = textures[matrix[i][j]];
        this.insertInCell(texture, j + initCol, i + initRow);
      }
    }
  }
}

//Mapa de um nivel
class Level extends Grid {
  constructor() {
    super(9, 9, 16);
    this.elementHTML.classList.add("game-scale");
  }
}

class Player {
  constructor(/** @type {Level} */ level) {
    this.level = level;
    this.pos = { x: 16, y: 16 };
  }

  render() {
    this.level.draw(textures.player, this.pos.x, this.pos.y);
  }
}

//Mover para a direita
//Arrow Right é pressionado
//O player é apagado do mapa
//O bloco anterior é desenhado novamente
//O player é desenhado a uma distância x a direita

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
