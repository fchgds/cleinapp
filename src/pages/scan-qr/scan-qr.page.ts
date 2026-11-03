import { Component, Input } from '@angular/core';
import {
  IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonTitle, IonToolbar, ModalController, ToastController
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { close } from 'ionicons/icons';
import { Subscription } from "rxjs";
import { QRScanner, QRScannerStatus } from "../../providers/qr-scanner";
import { AsistenciaService } from "../../providers/asistencia-service";

@Component({
  selector: 'page-scan-qr',
  templateUrl: 'scan-qr.page.html',
  styleUrls: ['scan-qr.page.scss'],
  imports: [IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonTitle, IonToolbar]
})
export class ScanQrPage {
  private scanSub: Subscription;
  @Input() public actividad: number;
  @Input() public id_admin: number;

  constructor(public modalController: ModalController,
              public qrScanner: QRScanner,
              public toastCtrl: ToastController,
              private asistenciaService: AsistenciaService
  ) {
    addIcons({ close });
  }




  ionViewWillEnter(){
    this.escaneo();
  }


  escaneo()
{
  this.showCamera();
  // Optionally request the permission early
  this.qrScanner.prepare()
    .then((status: QRScannerStatus) => {
      if (status.authorized) {
        // camera permission was granted
        console.log('Camera Permission Given');

        // start scanning
        this.scanSub = this.qrScanner.scan().subscribe((text: string) => {
          let usuario=text.substring(5, 8);
          this.presentToast("Registrado el usuario "+usuario);
          this.registrar(usuario);
          console.log(usuario);
          this.hideCamera();
          setTimeout(() => { this.escaneo(); }, 3000);
        });

        // show camera preview
        this.qrScanner.show();

        // wait for user to scan something, then the observable callback will be called

      } else if (status.denied) {
        // camera permission was permanently denied
        // you must use QRScanner.openSettings() method to guide the user to the settings page
        // then they can grant the permission from there
        console.log('Camera permission denied');
      } else {
        // permission was denied, but not permanently. You can ask for permission again at a later time.
        console.log('Permission denied for this runtime.');
      }
    })
    .catch((e: any) => console.log('Error is', e));
}



  closeModal() {
    this.modalController.dismiss();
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


  ionViewWillLeave(){
    this.scanSub?.unsubscribe();
    this.qrScanner.hide().catch(() => {}); // hide camera preview
    this.hideCamera();
  }
  showCamera() {
    (window.document.querySelector('ion-app') as HTMLElement).classList.add('cameraView');
  }

  hideCamera() {
    (window.document.querySelector('ion-app') as HTMLElement).classList.remove('cameraView');
  }

  registrar(user)
  {
    this.asistenciaService.registrarAsistencia(user,this.actividad,this.id_admin);
  }
}
