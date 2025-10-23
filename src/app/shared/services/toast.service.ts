import { Injectable } from '@angular/core';
import { ToastMessage, ToastType } from '../models/toast.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ToastService {
  private _toasts: ToastMessage[] = [];
  private toastsSubject = new BehaviorSubject<ToastMessage[]>([]);
  toasts$ = this.toastsSubject.asObservable();

  private currentId = 0;

  show(message: string, type: ToastType = 'info', duration: number = 3000) {
   
    const alreadyExists = this._toasts.find(t => t.message === message && t.type === type);
    if (alreadyExists) {
      return;
    }

    const toast: ToastMessage = {
      id: Date.now(), // unique ID
      message,
      type,
      duration
    };

    this._toasts.push(toast);
    this.toastsSubject.next([...this._toasts]);

    // set timeout for toast message
    setTimeout(() => {
      this.remove(toast.id);
    }, duration);
  }

  remove(id: number): void {
    this._toasts = this._toasts.filter(t => t.id !== id);
    this.toastsSubject.next([...this._toasts]);
  }
}
