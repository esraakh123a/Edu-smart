import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MessageService {
  private apiUrl = 'http://localhost:3000/message'; // عدلي حسب الـ backend URL

  constructor(private http: HttpClient) {}

  // 📩 إرسال رسالة
  sendMessage(conversationId: string, senderId: string, text: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/send`, { conversationId, senderId, text });
  }

  // 📜 جلب الرسائل لمحادثة معينة
  getMessages(conversationId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/get/${conversationId}`);
  }

  // ❌ حذف رسالة
  deleteMessage(messageId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete/${messageId}`);
  }

  // 📂 جلب كل المحادثات الخاصة باليوزر
  getUserConversations(userId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/conversations/${userId}`);
  }

  // 📂 جلب conversation واحد كامل مع الرسائل
  getConversationById(conversationId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/conversation/${conversationId}`);
  }
}
