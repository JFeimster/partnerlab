// Knowledge tools do not extend the version-1 seven-tool workspace data contract.
export const knowledgeToolIds=['plugin-template-library','plugin-instruction-inspector'] as const;
export function isKnowledgeTool(id:string){return knowledgeToolIds.some(x=>x===id);}
