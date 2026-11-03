export class Config {
  static urlBaseAPI: string = 'https://www.clein.org/api/';

  public static getLoggedUserId(): any {
    let userId = window.localStorage.getItem('userid');
    if (userId == '') {
      return null
    }
    return userId;
  }
}
