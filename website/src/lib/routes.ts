export const base=import.meta.env.BASE_URL.replace(/\/$/,'');
export const url=(path='')=>base+'/'+path.replace(/^\//,'');
export const months=['Unix & Bash','C & Architecture','Algorithms','Operating Systems','Networking','Storage Engines','Concurrency','Compilers','Distributed Systems','Open Source Engineering'];
export function lessonLabel(id:string){const m=id.match(/month-(\d+).*week-(\d+).*day-(\d+)/);return m?{month:Number(m[1]),week:Number(m[2]),day:Number(m[3])}:null;}