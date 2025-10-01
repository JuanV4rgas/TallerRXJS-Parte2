import { Component, Input } from '@angular/core';
import { Post, ReactionsObj } from '../../models/post';
import { Comment } from '../../models/comment';

@Component({
  selector: 'app-posts-list',
  templateUrl: './posts-list.component.html',
  styleUrls: ['./posts-list.component.css']
})
export class PostsListComponent {
  @Input() posts: (Post & { comments: Comment[] })[] = [];

  getReactionsCount(p: Post): number {
    const r = p.reactions as number | ReactionsObj;
    if (typeof r === 'number') return r;
    return r?.likes ?? 0;
  }
}
