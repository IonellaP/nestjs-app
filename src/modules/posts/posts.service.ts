import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { PatchPostDto } from './dto/patch-post.dto';
import { PutPostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
  posts: any;

  constructor() {
    this.posts = [
      {
        id: 1,
        title: 'First Post',
        content: 'This is the content of the first post.',
      },
      {
        id: 2,
        title: 'Second Post',
        content: 'This is the content of the second post.',
      },
      {
        id: 3,
        title: 'Third Post',
        content: 'This is the content of the third post.',
      },
    ];
  }

  getAllPosts() {
    return this.posts;
  }

  getPostById(id: string) {
    if (!this.posts.find((post) => post.id === parseInt(id))) {
      throw new HttpException('Not found', HttpStatus.NOT_FOUND);
    }
    return this.posts.find((post) => post.id === parseInt(id));
  }

  createPost(createPostDto: CreatePostDto) {
    const newPost = {
      id: this.posts.length + 1,
      title: createPostDto.title,
      content: createPostDto.content,
    };
    this.posts.push(newPost);
    return newPost;
  }

  updatePost(id: string, putPostDto: PutPostDto) {
    const postIndex = this.posts.findIndex((post) => post.id === parseInt(id));
    if (postIndex === -1) {
      throw new HttpException('Not found', HttpStatus.NOT_FOUND);
    }

    this.posts[postIndex] = {
      ...this.posts[postIndex],
      title: putPostDto.title,
      content: putPostDto.content,
    };

    this.posts[postIndex] = {
      id: parseInt(id),
      title: putPostDto.title,
      content: putPostDto.content,
    };

    return this.posts[postIndex];
  }

  partiallyUpdatePost(id: string, patchPostDto: PatchPostDto) {
    const postIndex = this.posts.findIndex((post) => post.id === parseInt(id));
    if (postIndex === -1) {
      throw new HttpException('Post not found', HttpStatus.NOT_FOUND);
    }

    const existingPost = this.posts[postIndex];

    this.posts[postIndex] = {
      id: parseInt(id),
      title:
        patchPostDto.title !== undefined
          ? patchPostDto.title
          : existingPost.title,
      content:
        patchPostDto.content !== undefined
          ? patchPostDto.content
          : existingPost.content,
    };

    return this.posts[postIndex];
  }

  deletePost(id: string) {
    const postIndex = this.posts.findIndex((post) => post.id === parseInt(id));
    if (postIndex === -1) {
      throw new HttpException('Not found', HttpStatus.NOT_FOUND);
    }

    this.posts.splice(postIndex, 1);
    return { message: 'Post deleted successfully' };
  }
}
