import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Ipost } from 'src/app/models/post';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { PostService } from 'src/app/services/post.service';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
 @Input()postInfo !: Ipost
  constructor(
    private _matdialog: MatDialog,
    private _postservice : PostService
  ) { }

  ngOnInit(): void {
  }

  onRemvoecard(post: number){
    let matconfig = new MatDialogConfig
    matconfig.data = `Are you sure you want to remvoe this dat with id ${post}?`
    matconfig.width = '400px'

    let matref = this._matdialog.open(GetconfirmComponent,matconfig)
    .afterClosed().subscribe(flag =>{
      if(flag){
        this._postservice.remvoecard(post).subscribe({
          next: data =>{
            this._postservice.setRemovecard(post)
          }
        })
      }
    })
  }

  onEdit(card:Ipost){
    this._postservice.editcardF(card)
  }

}
