import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonButton, IonContent, IonFooter, IonHeader, IonIcon, IonItem, IonSelect, IonSelectOption, IonTitle, IonToolbar,
  ModalController, NavController, ToastController
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { checkmark, logInOutline, qrCodeOutline } from 'ionicons/icons';
import { AsistenciaService } from "../../providers/asistencia-service";
import { AuthService } from "../../providers/auth-service";
import { ScanQrPage } from "../scan-qr/scan-qr.page";

@Component({
  selector: 'page-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    FormsModule, IonButton, IonContent, IonFooter, IonHeader, IonIcon, IonItem, IonSelect, IonSelectOption, IonTitle,
    IonToolbar
  ]
})
export class HomePage {
  scan : String;
  actividadseleccionada: number;
  actividades: Array<{id:number,titulo: string}>;
  id_admin: number;

  constructor(public navCtrl: NavController,
              private toastCtrl: ToastController,
              private modalController: ModalController,
              private asistenciaService: AsistenciaService,
              private authService: AuthService) {
    addIcons({ checkmark, logInOutline, qrCodeOutline });

    this.actividades = [
      {id:27,titulo:"Ponencia Magistral Miércoles 9:45"},
      {id:16, titulo:"Taller Liderazgo como Ventaja Competitiva"},
      {id:17,titulo:"Taller PMBok vs SCRUMbook"},
      {id:28,titulo:"Ponencia Magistral Miércoles 14:30"},
      {id:4,titulo:"Bloque Ponencias Estudiantiles, Había una vez ..."},
      {id:6,titulo:"Bloque Ponencias Estudiantiles, Diseño de marcos oculares ..."},
      {id:29,titulo:"Fiesta Dominicana"}
    ];
  }

  ionViewWillEnter()
  {
    this.id_admin = this.authService.adminId;
  }

  async scanOnclick() {
    if(typeof this.id_admin != 'undefined')
    {
      console.log(this.id_admin);
      if(typeof this.actividadseleccionada != 'undefined')
      {
        console.log(this.actividadseleccionada);
        const modal = await this.modalController.create({
          component: ScanQrPage,
          componentProps: { 'actividad': this.actividadseleccionada, 'id_admin': this.id_admin }
        });
        await modal.present();
      }
      else
      {
        this.presentToast("Seleccionar Actividad");
      }
    }
    else
    {
      this.presentToast("Hacer Login de Administrador");
    }
  }

  test()
  {
    this.asistenciaService.registrarAsistencia(314,this.actividadseleccionada,this.id_admin);
  }

  login()
  {
    this.navCtrl.navigateForward('/login');
  }

  async presentToast(text:string) {
    this.scan=text;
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

  isDefined(val) { return typeof val != 'undefined'; }
}
