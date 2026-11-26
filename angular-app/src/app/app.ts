import { Component, inject, signal, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { MessageService, Post } from './message.service';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(MessageService);

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  posts = signal<Post[]>([]);
  response = signal<unknown>(null);
  loading = signal(false);
  error = signal('');

  ngOnInit() {
    this.service.getPosts().subscribe({
      next: posts => this.posts.set(posts),
      error: () => this.error.set('Could not load posts')
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // Business logic: clean the data before sending it
    const raw = this.form.getRawValue();
    const payload = {
      name: raw.name.trim(),
      email: raw.email.trim().toLowerCase(),
      message: raw.message.trim()
    };

    this.loading.set(true);
    this.error.set('');
    this.service.send(payload).subscribe({
      next: res => {
        this.response.set(res);
        this.loading.set(false);
        this.form.reset();
      },
      error: () => {
        this.error.set('Submit failed, please try again');
        this.loading.set(false);
      }
    });
  }
}