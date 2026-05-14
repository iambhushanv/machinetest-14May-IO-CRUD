import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Istd } from '../../models/std';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../todo-card/get-confirm/get-confirm.component';
import { config } from 'rxjs';

@Component({
  selector: 'app-std-table',
  templateUrl: './std-table.component.html',
  styleUrls: ['./std-table.component.scss']
})
export class StdTableComponent implements OnInit {

  constructor(
    private _matDialog : MatDialog
    
  ) { }
  ngOnInit(): void {
  }

 
@Input() getstdArr !:  Array<Istd>
@Output() emitRemoveId : EventEmitter<string> = new EventEmitter<string>()
@Output() emitEditObj : EventEmitter<Istd> = new EventEmitter<Istd>()

trackByFun(index : number, std: Istd){
  return std.stdId
}

onRemove(id: string){
  console.log(id);

  let config = new MatDialogConfig
  config.width = '400px'
  config.disableClose = true
  config.data = `Are you sure, you want to remove student with id ${id} ?`

  let dialogM = this._matDialog.open(GetConfirmComponent, config)
  dialogM.afterClosed().subscribe( confirm => {
    if(confirm){
      this.emitRemoveId.emit(id)
    }
  })
  
}

onEdit(editObj : Istd){
  this.emitEditObj.emit(editObj)
}

}
