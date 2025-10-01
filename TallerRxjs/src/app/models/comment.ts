export interface CommentUser {
  id: number;
  username: string;
  fullName?: string;
}

export interface Comment {
  id: number;
  postId: number;
  body: string;
  user: CommentUser;
}
