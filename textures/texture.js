// Classe para carregar imagens 16x16
class Texture16 {
  constructor(path) {
    this.path = path;
    this.img = new Image(16, 16);

    // Promessa de imagem
    this.promise = this.loadImg();
  }

  // Retorna uma promessa de carregar ima imagem
  loadImg() {
    return new Promise((resolve, reject) => {
      this.img.src = this.path;

      this.img.onload = () => resolve(this.img);
      this.img.onerror = (err) => reject(err);
    });
  }

  // Retorna a imagem
  get() {
    return this.img;
  }
}

const textures = {
  bricks: new Texture16("./textures/map/bricks.png"),
  desert: new Texture16("./textures/map/desert.png"),
  player: new Texture16("./textures/player/heisenduck.png"),
};

function preloadTextures() {
  const promiseTextures = Object.values(textures).map((v) => v.promise);
  return Promise.all(promiseTextures);
}
