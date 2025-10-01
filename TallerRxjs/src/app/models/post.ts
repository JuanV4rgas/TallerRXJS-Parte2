export interface ReactionsObj {
  likes: number;
  dislikes: number;
}

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
  reactions: number | ReactionsObj;
  comments?: import('./comment').Comment[];
}
