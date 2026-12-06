export interface GenerationRequest {
 system: string;
 messages: {role: 'user' | 'assistant'; text: string}[];
 schema: Record<string, unknown>;
 maxOutputTokens: number;
 temperature: number;
 timeoutMs: number;
}
export type GenerationResult = {ok: true; text: string; complete: boolean} | {ok: false; status: number};
export interface LanguageProvider { generate(request: GenerationRequest): Promise<GenerationResult> }
