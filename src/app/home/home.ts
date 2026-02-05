import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../services/data';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, AsyncPipe],
  templateUrl: './home.html',
 styleUrls: ['./home.css']
})
export class HomeComponent {
  latestPosts$!: Observable<any[]>;

  constructor(private dataService: DataService) {
    this.latestPosts$ = this.dataService.posts$.pipe(
      map(posts => posts.slice(0, 5))
    );
  }
}
