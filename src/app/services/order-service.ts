import { inject, Injectable } from '@angular/core';
import { signal } from '@angular/core';
import { Order } from '../models/order.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OrderCreate } from '../models/order-create.model';
import { OrderItemCreate } from '../models/order-item-create.model';
import { OrderItem } from '../models/order-item.model';
import { AuthService } from './auth-service';
@Injectable({
  providedIn: 'root',
})
export class OrderService {
  baseUrl = 'https://localhost:44313';
  authService: AuthService = inject(AuthService);

  constructor(private http: HttpClient) {}
  getOrders<Order>(): Observable<Order> {

    return this.http.get<Order>(`${this.baseUrl}/api/orders`);
  }
  getOrderById<Order>(id: number): Observable<Order> {
    return this.http.get<Order>(`${this.baseUrl}/api/orders/${id}`);
  }
  createOrder<OrderCreate>(order: OrderCreate): Observable<Order> {
    return this.http.post<Order>(`${this.baseUrl}/api/orders`, order);
  }

  createOrderFromCart(order: Order): Observable<Order> {
    const orderCreate: OrderCreate = {
      id: 0,
      userId: this.authService.currentUser()?.id ?? 0,
      orderItems: order.orderItems.map(item => ({
        orderId: item.orderId,
        productId: item.productId,
        quantity: item.quantity,
        productPrice: item.productPrice
      })),
      orderSum: order.orderSum,
      status: order.status,
      orderDate: order.orderDate
    };
    return this.createOrder(orderCreate);
  }

  updateOrderStatus<Order>(id: number, order: Order): Observable<Order> {
    return this.http.put<Order>(`${this.baseUrl}/api/orders/${id}`, order);
  }

}
