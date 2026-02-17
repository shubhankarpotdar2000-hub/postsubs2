import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Ipost } from '../models/post';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';
import { SpinnerauthService } from './spinnerauth.service';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  constructor(
    private _http : HttpClient,
    private _spinnerservice : SpinnerauthService
  ) { }

  BASE_URL : string = environment.BASE_URL
  POST_URL : string = `${this.BASE_URL}/post.json`

  private addcardSub$: Subject<Ipost> = new Subject<Ipost>()
  addcardObs$: Observable<Ipost> = this.addcardSub$.asObservable()

  private removecardSub$: Subject<number> = new Subject<number>()
  removecardObs$: Observable<number> = this.removecardSub$.asObservable()

  private editcardSub$: Subject<Ipost> = new Subject<Ipost>()
  editcardObs$: Observable<Ipost> = this.editcardSub$.asObservable()

  private updtaecardSub$: Subject<Ipost> = new Subject<Ipost>()
  updatecardObs$: Observable<Ipost> = this.updtaecardSub$.asObservable()


  fetchallposts():Observable<Ipost[]>{
   return this._http.get(this.POST_URL).pipe(
    map((obj:any)=>{
    let postArr : Ipost[] = []
    for (const key in obj) {
      postArr.push({
        ...obj[key],
        id: key
      })
      
      
    }     
    return postArr
    })
   )
  }

  addcard(card : Ipost): Observable<Ipost>{
    return this._http.post<Ipost>(this.POST_URL, card)
  }

  setAddcard(card : Ipost){
    this.addcardSub$.next(card)
  }

  remvoecard(post: number): Observable<any>{
    let REMVOE_URL : string = `${this.BASE_URL}/post/${post}.json`
    return this._http.delete(REMVOE_URL)
  }

  setRemovecard(post: number){
    this.removecardSub$.next(post)
  }

  editcardF(card: Ipost){
    this.editcardSub$.next(card)
  }

  updatecard(card: Ipost):Observable<any>{
    let UPDATED_URL : string = `${this.BASE_URL}/post/${card.id}.json`
    return this._http.patch<any>(UPDATED_URL,card)

  }

  setupdatecard(card: Ipost){
    this.updtaecardSub$.next(card)
  }

}
