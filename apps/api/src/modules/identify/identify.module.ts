import { Module } from "@nestjs/common";
import { IdentifyService } from "./identify.service";

@Module({
  providers: [IdentifyService],
  exports: [IdentifyService],
})
export class IdentifyModule {}
