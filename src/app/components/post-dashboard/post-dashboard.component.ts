import { Component, OnInit } from '@angular/core';
import { Ipost } from 'src/app/models/post';
import { PostService } from 'src/app/services/post.service';
import { SnackbarService } from 'src/app/services/snackbar.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {
postArr : Ipost[] = []
  constructor(
    private _postservice : PostService,
    private _snackbar: SnackbarService
  ) { }

  trackById(id:number, post: Ipost){
    return post.id
  }

  ngOnInit(): void {
    this._postservice.fetchallposts().subscribe({
      next : data =>{
        this.postArr = data
        console.log(data);
        
      }
    })

    this.onaddcard();
    this.onremovepost()
    this.onupdate()
  }

  onaddcard(){
    this._postservice.addcardObs$.subscribe({
      next: data =>{
        this.postArr.unshift(data)
        this._snackbar.onpensnack(`The card with id ${data.id} is added successfully`)

      }
    })
  }

  onremovepost(){
    this._postservice.removecardObs$.subscribe(post =>{
      let getIndex = this.postArr.findIndex(t =>t.id === post)
      this.postArr.splice(getIndex, 1)
      this._snackbar.onpensnack(`The card with id ${post} is removed successfully`)
    })
  }

  onupdate(){
    this._postservice.updatecardObs$.subscribe(post=>{
      let getIndex = this.postArr.findIndex(t=>t.id=== post.id)
      this.postArr[getIndex] = post
      this._snackbar.onpensnack(`The card with id ${post.id} is updated successfully`)
    })
  }

}
