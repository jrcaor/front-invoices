import { Component, inject, model } from '@angular/core';
import { UserService } from '../../services/user_service/user-service';
import { User } from '../../model/interface_user';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-authentication',
  styleUrl: './authentication.css',
  templateUrl: './authentication.html',
  imports:[CommonModule, FormsModule],
  standalone: true
})
export class Authentication {

  mail = model<string>()
  passwd = model<string>()
  userService=inject(UserService)

  onMailInput(event: Event) {
    this.mail.set((event.target as HTMLInputElement).value);
  }

  onPasswordInput(event: Event) {
    this.passwd.set((event.target as HTMLInputElement).value);
  }

  logejarse() {
    
    let user=this.userService.validate(this.mail() as string,this.passwd() as string) as User
    console.debug(user)
    if (Object.keys(user).length==0){
      console.log("usuaria no vàlid")
    }
    else{
      console.log("usuari valid")
    }
    //user={id: 3, mail: 'user3@gmail.com', passwd: 'user3', name: 'user3',surname:'surname3'};
    //this.userService.addUser(user);
    //console.log(this.userService.users)
  }
}
