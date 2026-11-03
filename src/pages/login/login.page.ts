import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import {
  IonBackButton, IonButton, IonButtons, IonCol, IonContent, IonHeader, IonInput, IonItem, IonList, IonRow, IonText,
  IonTitle, IonToolbar, LoadingController, NavController, ToastController
} from '@ionic/angular';

import { AuthService } from '../../providers/auth-service';


@Component({
  selector: 'page-user',
  templateUrl: 'login.page.html',
  styleUrls: ['login.page.scss'],
  imports: [
    FormsModule, IonBackButton, IonButton, IonButtons, IonCol, IonContent, IonHeader, IonInput, IonItem, IonList,
    IonRow, IonText, IonTitle, IonToolbar
  ]
})
export class LoginPage {
  login = { username: '', password: '' };
  submitted = false;

  constructor(public navCtrl: NavController,
              private toastCtrl: ToastController,
              public authService : AuthService,
              public loadingController: LoadingController,

  ) {
    this.login.username="";
    this.login.password="";
  }

  async onLogin(form: NgForm) {
    this.submitted = true;

    if (form.valid) {
      const loading = await this.loadingController.create({ message: 'Ingresando' });
      await loading.present();
      this.authService.loginWithEmail(this.login).then(data => {
        if (data.success == true) {
          this.authService.isLogged = true;
          this.authService.adminId = data.data[0].admin_id;
          loading.dismiss();
          this.presentToast("Login Correcto");
          setTimeout(() => { this.navCtrl.navigateRoot('/home'); }, 2000);

        } else {
          loading.dismiss();
          this.presentToast("Error en Usuario o Contraseña");
          setTimeout(() => {
            console.log(data);
            }, 2000);
        }
      }).catch(err => {
        loading.dismiss();
        this.presentToast("Error en Comunicación");
        setTimeout(() => {
          console.log(err);
        }, 2000);
      });
    }
  }

  async presentToast(text:string) {
    const toast = await this.toastCtrl.create({
      message: text,
      duration: 3000,
      position: 'middle'
    });

    toast.onDidDismiss().then(() => {
      console.log('Dismissed toast');
    });

    await toast.present();
  }
}
