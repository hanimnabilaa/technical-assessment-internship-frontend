import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

export interface Post {
  id: number;
  title: string;
}

@Injectable({ providedIn: 'root' })
export class MessageService {
  private http = inject(HttpClient);
  private url = 'https://jsonplaceholder.typicode.com/posts';

  send(data: ContactMessage): Observable<unknown> {
    return this.http.post(this.url, data);
  }

  getPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(this.url + '?_limit=5');
  }
}