import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {
  }

  login(credentials: { username: string, email: string, password: string }) {
    console.log(credentials);
    return this.http.post(`${this.apiUrl}/login`, credentials);
  }

  signUp(credentials: { username: string, email: string, password: string }) {
    console.log(credentials);
    return this.http.post(`${this.apiUrl}/sign-up`, credentials);
  }
}
