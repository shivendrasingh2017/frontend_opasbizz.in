import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { user } from '../app/model/user';

@Injectable({
  providedIn: 'root'
})
export class MasterService {

  http=inject(HttpClient)
  
  login(obj:user){
<<<<<<< HEAD
    // console.log("OBJ>>>",obj)
    return this.http.post("https://opasbizz.in/api/auth/login",obj)
  }
  getData(){
        return this.http.get("https://opasbizz.in/api/opas/get")
=======
    console.log("OBJ>>>",obj)
    return this.http.post("https://opasinfra.com/backend/auth/login",obj)
  }
  getData(){
        return this.http.get("https://opasinfra.com/backend/opas/get")
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b
  }
  
  
}
<<<<<<< HEAD


=======
>>>>>>> 4e635d36d1ff844de87da5a4ff9d6bee2bf72f6b
