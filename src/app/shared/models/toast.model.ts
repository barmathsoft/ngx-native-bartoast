export type ToastType = 'success'|'error'|'info'|'warning';
export interface ToastMessage{
    id:number,
    message:string,
    type:string,
    duration:number
}