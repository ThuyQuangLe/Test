import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Category } from '../models/category';

@Injectable({
  providedIn: 'root'
})
export class CategoryServiceTsService {

  apiUrl = 'http://localhost:5297/categories'
  constructor(private http : HttpClient) { }
  getAllCategories() : Observable<Category[]>{
      return this.http.get<Category[]>(this.apiUrl)
  }
}
