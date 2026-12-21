import { Application, Container, Assets, Sprite, Texture } from 'pixi.js';
import { World, Entity } from 'super-ecs';

import { PositionComponent, RandomMovementComponent, SpriteComponent } from './components';
import { PositionSystem, RandomMovementSystem, SpriteSystem } from './systems';

const app = new Application();

async function start(): Promise<void> {
  await app.init({
    width: 600,
    height: 400,
    backgroundColor: 0x1099bb,
    resolution: window.devicePixelRatio || 1,
    sharedTicker: true,
    hello: true,
  });

  document.body.appendChild(app.canvas);
  const container = new Container();
  app.stage.addChild(container);

  Assets.addBundle('assets', {
    p1: './assets/p1_front.png',
    p2: './assets/p2_front.png',
  });

  await Assets.loadBundle('assets');
  init(container);
}

start().catch(console.error);

function init(container: Container): void {
  const world = new World();

  // systems
  world.addSystem(new SpriteSystem(container)).addSystem(new PositionSystem()).addSystem(new RandomMovementSystem());

  // entities
  Array.from({ length: 50 }).forEach(() => {
    const entity = createHeroEntity();
    world.addEntity(entity);
  });

  // game loop
  app.ticker.add(ticker =>
    world.update({
      deltaTime: ticker.deltaTime,
      elapsedMS: ticker.elapsedMS,
      lastTime: ticker.lastTime,
    })
  );
}

function createHeroEntity(): Entity {
  const direction = Math.floor(Math.random() * 10) > 5 ? -1 : 1;
  const x = Math.floor(Math.random() * 600);
  const y = Math.floor(Math.random() * 400);
  const textureName = Math.floor(Math.random() * 10) > 5 ? 'p1' : 'p2';

  const hero = new Entity();
  hero
    .addComponent(new PositionComponent({ x, y }))
    .addComponent(new RandomMovementComponent({ direction }))
    .addComponent(
      new SpriteComponent({
        sprite: new Sprite(Texture.from(textureName)),
      })
    );

  return hero;
}
