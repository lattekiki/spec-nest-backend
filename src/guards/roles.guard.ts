import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { ROLES } from "src/decorator/roles.decorator";

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private reflactor: Reflector){}

    canActivate(context: ExecutionContext): boolean {
        const reqRoles = this.reflactor.getAllAndOverride<string[]>(ROLES, [
            context.getHandler(),
            context.getClass(),
        ]);

        if(!reqRoles) return true;

        const {user} = context.switchToHttp().getRequest()
        if(!user) return false;

        const hasRole = reqRoles.some((role) => user?.role === role);
        if (!hasRole) {
      throw new ForbiddenException('Access denied');
    }

    return true
    }
}