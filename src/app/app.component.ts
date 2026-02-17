import { Component, OnInit } from '@angular/core';
import { SpinnerauthService } from './services/spinnerauth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'postsubs2';

  isLoading :boolean = false

  constructor(
    private _spinner:SpinnerauthService
  ){}

  ngOnInit(): void {
    this._spinner.spinnerstatusSub$.subscribe(res=>{
      this.isLoading = res
    })
  }
}
