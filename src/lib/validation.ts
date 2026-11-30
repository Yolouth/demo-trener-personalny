export const validEmail=(v:string)=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
export const validPhone=(v:string)=>/^\+?[\d\s()-]+$/.test(v.trim())&&v.replace(/\D/g,'').length>=9&&v.replace(/\D/g,'').length<=15;
