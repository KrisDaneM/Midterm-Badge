import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService, Post } from '../services/data';
import { Observable, combineLatest, map, startWith } from 'rxjs';
import { FormsModule, ReactiveFormsModule, FormControl } from '@angular/forms';
import { TruncatePipe } from '../pipes/truncate-pipe';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, TruncatePipe],
  templateUrl: './services.html',
  styleUrls: ['./services.css']

})
export class ServicesComponent {

  searchControl = new FormControl('');
  posts$!: Observable<Post[]>;
  filteredPosts$!: Observable<Post[]>;

  constructor(private dataService: DataService) {
    this.posts$ = this.dataService.posts$;

    // Combine posts with search input stream
    this.filteredPosts$ = combineLatest([
      this.posts$,
      this.searchControl.valueChanges.pipe(startWith(''))
    ]).pipe(
      map(([posts, term]) => {
        const search = (term || '').toLowerCase().trim();

        return posts.filter(p =>
          p.title.toLowerCase().includes(search) ||
          p.body.toLowerCase().includes(search)
        );
      })
    );
  }
}
