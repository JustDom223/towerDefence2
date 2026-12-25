// src/entities/enemies/BasicEnemy.ts
import { EnemyFoundation } from './EnemyFoundation';
import { Position } from '../Entity';
import { Node } from '../../config/MapTypes';

export class BasicEnemy extends EnemyFoundation {
    private static MAX_HEALTH = 100;
    private static SIZE = 30;
    private static SPEED = 50;
    private static VALUE = 1; 
    private static DAMAGE = 1

    constructor(
        id: string,
        position: Position,
        path: Node[],
        onReachedEnd: () => void
    ) {
        super(
            id,
            position,
            BasicEnemy.SIZE,
            BasicEnemy.MAX_HEALTH,
            BasicEnemy.SPEED,
            BasicEnemy.VALUE,
            BasicEnemy.DAMAGE,
            path,
            onReachedEnd
        );
    }

    protected getMaxHealth(): number {
        return BasicEnemy.MAX_HEALTH;
    }

    protected onDeath(): void {
        // Logic for when BasicEnemy dies (e.g., award resources to player)
        console.log(`${this.id} has been destroyed.`);
        // Example: player.resources += 10;
    }

    public render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = 'red'; // Specific color for BasicEnemy
        super.render(ctx);
    }
}
