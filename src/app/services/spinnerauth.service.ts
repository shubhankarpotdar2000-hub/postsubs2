import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SpinnerauthService {

  constructor() { }

  spinnerstatusSub$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false)
}
