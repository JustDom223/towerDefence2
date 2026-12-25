// src/entities/enemies/EnemyFoundation.ts
import { Entity, Position } from '../Entity';
import { ProjectileFoundation } from '../projectiles/ProjectileFoundation';
export abstract class TowerFoundation extends Entity {
    protected targets: [];
    protected rateOfFire: number
    protected projectile :  ProjectileFoundation[]


    constructor(
        id: string,
        position: Position,
        size: number,
        targets: [],
        rateOfFire:number,
        projectile: ProjectileFoundation[]
    ) {
        super(id, position, size);
        this.targets = targets
        this.rateOfFire = rateOfFire
        this.projectile = projectile

    // Common movement logic
    public update(deltaTime: number): void {


        // Calculate the distance to the target node
        


    }

    // Common render logic (can be overridden by subclasses)
    public render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = 'blue'; // Default Enemy Color
        ctx.fillRect(
            this.position.x - this.size / 2,
            this.position.y - this.size / 2,
            this.size,
            this.size
        );

    }

      

}
}