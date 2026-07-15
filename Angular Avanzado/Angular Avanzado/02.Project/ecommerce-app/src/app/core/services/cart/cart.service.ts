import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, map, Observable, of, retry, switchMap, tap } from 'rxjs';
import { Cart } from '../../types/Cart';
import { AuthService } from '../auth/auth.service';
import { HttpClient } from '@angular/common/http';
import { ToastComponent } from '../../../components/shared/toast/toast.component';
import { ToastService } from '../toast/toast.service';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private baseUrl = 'http://localhost:3000/api/cart';

  private cartSubject = new BehaviorSubject<Cart | null>(null);
  cart$ = this.cartSubject.asObservable();

  constructor(
    private authService: AuthService,
    private httpClient: HttpClient,
    private toastService: ToastService
  ) {
    this.loadCart();  // no importa q componente sea, cuando se mande llamar va a cargar el carrito
  }

  private getUserId(): string | null {
    const userId = this.authService.decodedToken?.userId;

    return userId ?? null; // return userId OR null
  }

  loadCart(): void {
    const userId = this.getUserId();
    if (!userId) {
      return;
    }

    this.getCartByUSer(userId).subscribe({
      // manda llamar getCartByUser
      next: (cart) => this.cartSubject.next(cart), // si cambia el carrito se gurdan los cambios en el next
      error: (error) => {
        console.log(error);
        this.cartSubject.next(null); // si tiene un error se deja vacío
      },
    });
  }

  getCartByUSer(userId: string): Observable<Cart | null> {
    // va a buscar el carrito de la API en la API
    return this.httpClient.get<Cart>(`${this.baseUrl}/user/${userId}`).pipe(        //se sacó la estructura de la API "http://localhost:3000/user/:id"
      catchError((error) => {
        tap((data)=>{
          console.log(data);
        })
        if (error.status === 404) {
          console.log('Carrito no encontrado');
        }
        console.log(error);
        return of(null);

      })
    );
  }

  addToCart(productId:string, quantity: number = 1):Observable<Cart | null>{
    const userId = this.getUserId();
    if (!userId){
      console.log('Usuario no autenticado')
      return of(null) // "of" convierte cualquier valor en observable
    }
    const payLoad = {
      userId,
      productId,
      quantity
    };

    return this.httpClient.post(`${this.baseUrl}/add-products`,payLoad).pipe(
      switchMap(data=>{  //switchMap cambia el observable por otro observable
        console.log(data);
        return this.getCartByUSer(userId); // se actualiza y nos regresa el valor ya actualizado o null

      }),
      tap((uptdatedCart)=>{
        this.toastService.success('producto agregado al carrito') // se llama el toast para q salga q si jaló
        this.cartSubject.next(uptdatedCart);  // regresa el valor del observable ya utilizado al carrito 
      })
    )
  }

  get cartItemCount():Observable<number>{
    return this.cart$.pipe(
      map(cart =>{
        if(!cart || !cart.products){    
          return 0;
        }
        return cart.products.reduce((total, item)=>{
          return total + item.quantity  //cada que se agrega 1 producto se actualiza
        }, 0); // necesitamos poner el 0 por si no hay productos
      })
    );

  }
}
