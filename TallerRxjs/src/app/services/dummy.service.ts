import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, map, catchError } from 'rxjs';
import { User } from '../models/user';
import { Post } from '../models/post';
import { Comment } from '../models/comment';

@Injectable({ providedIn: 'root' })
export class DummyService {
  private readonly API_URL = 'https://dummyjson.com';

  constructor(private http: HttpClient) {}

  getUserByUsername(username: string): Observable<User | null> {
    const url = `${this.API_URL}/users/filter?key=username&value=${encodeURIComponent(username)}`;
    return this.http.get<{ users: User[] }>(url).pipe(
      map(res => (res.users && res.users.length ? res.users[0] : null)),
      catchError(() => of(null))
    );
  }

  getPostsByUser(userId: number): Observable<Post[]> {
    const url = `${this.API_URL}/posts/user/${userId}`;
    return this.http.get<{ posts: Post[] }>(url).pipe(
      map(res => res.posts ?? []),
      catchError(() => of([]))
    );
  }

  getCommentsByPost(postId: number): Observable<Comment[]> {
    const url = `${this.API_URL}/comments/post/${postId}`;
    return this.http.get<{ comments: Comment[] }>(url).pipe(
      map(res => res.comments ?? []),
      catchError(() => of([]))
    );
  }
}
