import { Controller, Get } from "@nestjs/common";
import { get } from "http";

@Controller('health')
export class HealthController{
    @Get()
    check(){
        return { status: 'ok', time: new Date().toISOString() };
    }
}