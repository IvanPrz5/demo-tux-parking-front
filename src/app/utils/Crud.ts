import { HttpClient } from "@angular/common/http";

export class Crud {
  API_URL: string;

  constructor(public http: HttpClient, nameComponent: string) {
    this.API_URL = '';
  }

  findAllByEstatus() {
    return this.http.get(this.API_URL + "/findAllByStatus");
  }

  findByIdAndEstatus(id: number) {
    return this.http.get(this.API_URL + "/findByIdAndStatus/" + id);
  }

  save(obj: any) {
    return this.http.post(this.API_URL + "/save", obj)
  }

  update(obj: any) {
    return this.http.put(this.API_URL + "/update/" + obj.id, obj)
  }
}
