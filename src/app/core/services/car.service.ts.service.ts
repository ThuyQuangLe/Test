import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Car } from '../models/car';

@Injectable({
  providedIn: 'root'
})
export class CarServiceTsService {
  apiUrl = "http://localhost:5297/cars"

  constructor(private http : HttpClient) { }

  getAllCar() : Observable<Car[]>{

     return this.http.get<Car[]>(this.apiUrl)
  }
}
