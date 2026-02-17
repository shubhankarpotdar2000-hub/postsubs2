import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-getconfirm',
  templateUrl: './getconfirm.component.html',
  styleUrls: ['./getconfirm.component.scss']
})
export class GetconfirmComponent implements OnInit {

  msg!: string
  constructor(
    private _matref: MatDialogRef<GetconfirmComponent>,
    @Inject(MAT_DIALOG_DATA)data: string
  ) { }

  ngOnInit(): void {
  }

  onclose(flag:boolean){
    this._matref.close(flag)
  }

}
