import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { Ipost } from 'src/app/models/post';
import { PostService } from 'src/app/services/post.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {

isInEditMode : boolean = false 
postForm !: FormGroup
editid !: number

  constructor(
    private _postservice : PostService
  ) { }

  ngOnInit(): void {
    this.createpostForm()
    this.oneditcard()
  }

  createpostForm(){
    this.postForm = new FormGroup({
      title: new FormControl(null, [Validators.required]),
      body : new FormControl(null, [Validators.required]),
      userId : new FormControl(null, [Validators.required])
    })
  }

  oncardAdd(){
    if(this.postForm.valid){
      let ADDpostobj  = this.postForm.value

      this._postservice.addcard(ADDpostobj).subscribe({
        next:data=>{
          this.postForm.reset()
          this._postservice.setAddcard({
            ...ADDpostobj,
            id : data.title
          })
        }
      })
    }

  }

  oneditcard(){
    this._postservice.editcardObs$.subscribe(card=>{
      if(card){
        this.isInEditMode = true
        this.editid = card.id
        this.postForm.patchValue(card)
      }
    })
  }

  onupdatecard(){
    if(this.postForm.valid){
      let UPDATED_OBJ: Ipost ={
        ...this.postForm.value,
        id: this.editid
      }
      this._postservice.updatecard(UPDATED_OBJ).subscribe({
        next: data =>{
          this.isInEditMode = false 
          this.postForm.reset()
          this._postservice.setupdatecard(UPDATED_OBJ)
        },
        error: err =>{
          console.log(err);
          
        }
      })
    }
  }

}
