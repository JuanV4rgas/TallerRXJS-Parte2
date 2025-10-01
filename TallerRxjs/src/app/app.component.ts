import { Component } from '@angular/core';
import { DummyService } from './services/dummy.service';
import { User } from './models/user';
import { Post } from './models/post';
import { Comment } from './models/comment';
import { forkJoin, of, switchMap, map, finalize } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Taller RxJS';

  searchUsername = '';
  loading = false;
  errorMsg = '';

  user: User | null = null;
  posts: (Post & { comments: Comment[] })[] = [];

  constructor(private api: DummyService) {}

  searchUser(): void {
    const q = (this.searchUsername || '').trim();
    this.errorMsg = '';
    this.user = null;
    this.posts = [];

    if (!q) {
      this.errorMsg = 'Escribe un username para buscar.';
      return;
    }

    this.loading = true;

    this.api.getUserByUsername(q).pipe(
      switchMap((u) => {
        if (!u) {
          this.errorMsg = 'No se encontró ningún usuario con ese username.';
          return of<{ user: User | null; posts: (Post & { comments: Comment[] })[] }>({ user: null, posts: [] });
        }
        this.user = u;
        // 1) Traer posts del usuario
        return this.api.getPostsByUser(u.id).pipe(
          // 2) Para cada post, traer sus comentarios en paralelo
          switchMap((posts: Post[]) => {
            if (!posts.length) return of<{ user: User; posts: (Post & { comments: Comment[] })[] }>({ user: u, posts: [] });
            const withComments$ = posts.map(p =>
              this.api.getCommentsByPost(p.id).pipe(
                map(comments => ({ ...p, comments }))
              )
            );
            return forkJoin(withComments$).pipe(
              map(arr => ({ user: u, posts: arr }))
            );
          })
        );
      }),
      finalize(() => (this.loading = false))
    ).subscribe({
      next: (res) => {
        // Cuando u === null, next trae { user: null, posts: [] }
        if (res?.user) this.user = res.user;
        this.posts = res?.posts ?? [];
      },
      error: () => {
        this.errorMsg = 'Ocurrió un error al consultar la API.';
      }
    });
  }
}
