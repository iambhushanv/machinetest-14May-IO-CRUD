import { Component, OnInit } from '@angular/core';
import { Istd } from '../../models/std';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarService } from '../../service/snackBar.service';

@Component({
  selector: 'app-std-dashboard',
  templateUrl: './std-dashboard.component.html',
  styleUrls: ['./std-dashboard.component.scss']
})
export class StdDashboardComponent implements OnInit {

  constructor(
    private _matSnackBar : SnackBarService
  ) { }
  ngOnInit(): void {
  }

  editObj !: Istd

  stdArr: Array<Istd> = [ 
    {
    fname: 'jhon',
    lname : 'Doe',
    email : 'jhon@email.com',
    contact : 1234567890,
    isActive : true,
    stdId : '123'
  },
   {
    fname: 'May',
    lname : 'Doe',
    email : 'may@email.com',
    contact : 1234567890,
    isActive : false,
    stdId : '124'
  },
   {
    fname: 'Stark',
    lname : 'Doe',
    email : 'stark@email.com',
    contact : 1234567890,
    isActive : true,
    stdId : '125'
  },

]

getemitstd(std: Istd){
  this.stdArr.unshift(std)

  this._matSnackBar.openSnackBar('The new student with id ${std.stdId} added successfully !!!')

}

getRemoveId(id: string){
  let getIndex = this.stdArr.findIndex(s => s.stdId === id)
  this.stdArr.splice(getIndex, 1)
  this._matSnackBar.openSnackBar(`The student with Id ${id} is removed successfully !!!`)
}

getEditObj(editstd: Istd){
  this.editObj = editstd
}

updatestd(std: Istd){
  let getIndex = this.stdArr.findIndex(s => s.stdId === std.stdId)
  this.stdArr[getIndex]= std
  this._matSnackBar.openSnackBar(`The student with Id ${std.stdId} is updated successfully !!!`)
}
}
