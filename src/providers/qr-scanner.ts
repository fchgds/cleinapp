import { Injectable, NgZone } from '@angular/core';
import { Observable } from 'rxjs';

export interface QRScannerStatus {
  authorized: boolean;
  denied: boolean;
  restricted: boolean;
  prepared: boolean;
  showing: boolean;
  [key: string]: any;
}

declare const window: Window & { QRScanner?: any };

/*
  Thin wrapper around the global `QRScanner` exposed by cordova-plugin-qrscanner.
  Replaces @ionic-native/qr-scanner, which does not work with current Angular.
  Callbacks are re-entered into the Angular zone so the UI updates.
*/
@Injectable({ providedIn: 'root' })
export class QRScanner {

  constructor(private zone: NgZone) {
  }

  private get plugin(): any {
    if (!window.QRScanner) {
      throw new Error('cordova-plugin-qrscanner no está disponible');
    }
    return window.QRScanner;
  }

  prepare(): Promise<QRScannerStatus> {
    return new Promise((resolve, reject) => {
      this.plugin.prepare((err, status) => this.zone.run(() => err ? reject(err) : resolve(status)));
    });
  }

  scan(): Observable<string> {
    return new Observable<string>(observer => {
      this.plugin.scan((err, text) => this.zone.run(() => err ? observer.error(err) : observer.next(text)));
      return () => this.plugin.cancelScan();
    });
  }

  show(): Promise<QRScannerStatus> {
    return new Promise(resolve => this.plugin.show(status => this.zone.run(() => resolve(status))));
  }

  hide(): Promise<QRScannerStatus> {
    return new Promise(resolve => this.plugin.hide(status => this.zone.run(() => resolve(status))));
  }
}
