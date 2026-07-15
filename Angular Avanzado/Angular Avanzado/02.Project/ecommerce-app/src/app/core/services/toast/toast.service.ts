import { Injectable } from '@angular/core';
import { BehaviorSubject, ReplaySubject } from 'rxjs';
import { ToastMessage } from '../../types/ToastMessage';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private toastSubject: BehaviorSubject<ToastMessage[]> = new BehaviorSubject<
    ToastMessage[]
  >([]);

  readonly toast$ = this.toastSubject.asObservable();

  private toastHistorySubject: ReplaySubject<ToastMessage> =
    new ReplaySubject<ToastMessage>(10);

  toastHistory = this.toastHistorySubject.asObservable();

  private counter: number = 0;

  constructor() {}

  private show(toastPartial: Omit<ToastMessage, 'id'>) {
    const id = ++this.counter;
    const newToast: ToastMessage = { ...toastPartial, id };
    const currentToast = this.toastSubject.value;

    this.toastSubject.next([...currentToast, newToast]); // Aqui recibe el array y le agrega el valor nuevo
    this.toastHistorySubject.next(newToast); // Solo recibe el message y lo agrega en el buffer
  }
  

  dismiss(id: number) {
    const update = this.toastSubject.value.filter((t) => t.id !== id);
    this.toastSubject.next(update);
  }

  success(text:string){
    this.show({text,type:'success', duration});
  }

  error(text:string){
    this.show({text,type:'error', duration});
  }
}
