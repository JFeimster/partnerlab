import type {DecisionInput} from './v1';
export const advancedToolIds=['mcp-integration-planner','plugin-architecture-visualizer','plugin-distribution-planner'] as const;
export type AdvancedToolId=typeof advancedToolIds[number];
export function isAdvancedTool(id:string):id is AdvancedToolId{return advancedToolIds.some(x=>x===id);}
export type IntegrationPlanInput={system:string;operation:string;access:'read'|'write';transport:'local'|'remote';authentication:'none'|'oauth'|'token';scope:string;approval:boolean;syntheticTests:boolean};
export type GraphInput=DecisionInput;
export type DistributionInput={audience:'private'|'team'|'public';channel:'standalone'|'embed'|'widget'|'plugin';reviewed:boolean;permissionsReviewed:boolean;testsPassed:boolean;privacyReviewed:boolean;platformVerified:boolean};
export const planningScope='Planning only. No external operation, installation, platform approval or deployment is performed.';
