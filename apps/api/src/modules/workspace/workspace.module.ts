import { Module } from "@nestjs/common";
import { WorkspaceService } from "@/modules/workspace/workspace.service";
import { WorkspaceController } from "@/modules/workspace/workspace.controller";

@Module({
  controllers: [WorkspaceController],
  providers: [WorkspaceService],
})
export class WorkspaceModule {}
