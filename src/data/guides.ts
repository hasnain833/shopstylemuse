import {readJsonDir} from './products';
export type Guide={slug:string;title:string;dek:string;intro:string[];productSlugs:string[];closing:string;order?:number};
export const guides=readJsonDir<Guide>('content/guides');
