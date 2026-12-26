/**
 * Tipos oficiais do ecossistema Jornal Tá na Gamela / Guia Ok Gamela.
 * Arquivo apenas de definição (não altera o layout nem o HTML em produção).
 */

export const DOMINIO_CANONICO = 'https://jornaltanagamela.com.br' as const;

/* -------------------------------------------------------------------------- */
/* 1. Território e Editorias (A1 a A12)                                       */
/* -------------------------------------------------------------------------- */

export type BairroBacia =
  | 'Itacorubi'
  | 'Córrego Grande'
  | 'Santa Mônica'
  | 'Trindade'
  | 'Pantanal'
  | 'Carvoeira'
  | 'Parque São Jorge'
  | 'João Paulo';

export type EditoriaId =
  | 'A1'
  | 'A2'
  | 'A3'
  | 'A4'
  | 'A5'
  | 'A6'
  | 'A7'
  | 'A8'
  | 'A9'
  | 'A10'
  | 'A11'
  | 'A12';

/* -------------------------------------------------------------------------- */
/* 2. Guia Digital Ok Gamela (baseComercioGamela & JSON-LD LocalBusiness)     */
/* -------------------------------------------------------------------------- */

export type StatusListagem = 'ativo' | 'pendente';

export interface Coordenadas {
  lat: number;
  lng: number;
}

export interface ComercioGamela {
  id: string;
  nome: string;
  desc: string;
  nicho: string;
  bairro: BairroBacia;
  enderecoFixo: string;
  coordsFixas: Coordenadas;
  telefone: string;
  whatsapp?: string; // Opcional: só preencher após validar se opera no WhatsApp
  horario?: string;
  status: StatusListagem;
}

/* -------------------------------------------------------------------------- */
/* 3. Validação de Conteúdo (espelho do contentValidator.js)                  */
/* -------------------------------------------------------------------------- */

export interface CuriosidadeItem {
  title: string;
  description: string;
}

export interface ConteudoMateria {
  editoria?: EditoriaId;
  headline: string;
  body: string;
  citations: string[];
  curiosities: CuriosidadeItem[];
}

export interface RelatorioValidacao {
  isValidForPage: boolean;
  warnings?: string[];
  errors?: string[];
}

/* -------------------------------------------------------------------------- */
/* 4. Chamadas à API do Gemini (texto e áudio TTS)                            */
/* -------------------------------------------------------------------------- */

export interface GeminiTextResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
}

export interface GeminiAudioResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        inlineData?: {
          data: string;
          mimeType: string;
        };
      }>;
    };
  }>;
}
