import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Coffee } from '../interfaces/coffee';

@Injectable({
  providedIn: 'root',
})
export class CoffeeService {
  // coffeeList: Coffee[];
  private apiUrl = "https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/4-frontend-libaries/challenges/group_1/data/simple-coffee-listing-data.json";

  constructor(private http: HttpClient) {
    // this.coffeeList = [
    // {
    //   id: 1,
    //     name: "Cappuccino",
    //       image: "https://csyxkpbavpcrhwqhcpyy.supabase.co/storage/v1/object/public/assets/coffee-challenge/cappuccino.jpg",
    //         price: "$5.20",
    //           rating: 4.7,
    //             votes: 65,
    //               popular: true,
    //                 available: true
    // },
    // {
    //   id: 2,
    //     name: "House Coffee",
    //       image: "https://csyxkpbavpcrhwqhcpyy.supabase.co/storage/v1/object/public/assets/coffee-challenge/house-coffee.jpg",
    //         price: "$3.50",
    //           rating: 4.85,
    //             votes: 15,
    //               popular: true,
    //                 available: true
    // },
    // {
    //   id: 3,
    //     name: "Espresso",
    //       image: "https://csyxkpbavpcrhwqhcpyy.supabase.co/storage/v1/object/public/assets/coffee-challenge/espresso.jpg",
    //         price: "$2.50",
    //           rating: 4.9,
    //             votes: 55,
    //               popular: false,
    //                 available: true
    // },
    // {
    //   id: 4,
    //     name: "Coffee Latte",
    //       image: "https://csyxkpbavpcrhwqhcpyy.supabase.co/storage/v1/object/public/assets/coffee-challenge/coffee-latte.jpg",
    //         price: "$4.50",
    //           rating: 5,
    //             votes: 23,
    //               popular: false,
    //                 available: true
    // },
    // {
    //   id: 5,
    //     name: "Chocolate Coffee",
    //       image: "https://csyxkpbavpcrhwqhcpyy.supabase.co/storage/v1/object/public/assets/coffee-challenge/chocolate-coffee.jpg",
    //         price: "$4.00",
    //           rating: 4.65,
    //             votes: 122,
    //               popular: false,
    //                 available: false
    // },
    // {
    //   id: 6,
    //     name: "Valentine Special",
    //       image: "https://csyxkpbavpcrhwqhcpyy.supabase.co/storage/v1/object/public/assets/coffee-challenge/valentine-special.jpg",
    //         price: "$5.50",
    //           rating: null,
    //             votes: 0,
    //               popular: false,
    //                 available: true
    // }
    // ]
  }

  getCoffeesList(): Observable<Coffee[]> {
    return this.http.get<Coffee[]>(this.apiUrl)
  }

}
