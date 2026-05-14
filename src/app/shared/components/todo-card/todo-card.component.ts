import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../models/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from './get-confirm/get-confirm.component';
import { config } from 'rxjs';

@Component({
  selector: 'app-todo-card',
  templateUrl: './todo-card.component.html',
  styleUrls: ['./todo-card.component.scss']
})
export class TodoCardComponent implements OnInit {

  constructor(
    private _matDialog: MatDialog
  ) { }
  ngOnInit(): void {
  }


  @Input() getTodos !: Array<Itodo>
  @Output() emitRemoveId: EventEmitter<string> = new EventEmitter<string>()
  @Output() emitEditObj: EventEmitter<Itodo> = new EventEmitter<Itodo>()


  trackByFun(index: number, todo: Itodo) {
    return todo.todoId
  }

  onRemove(id: string) {
    console.log(id);

    let config = new MatDialogConfig
    config.width = '400px'
    config.disableClose = true
    config.data = `Are you sure, you want to remove the todo with Id ${id} ?`

    let dialog = this._matDialog.open(GetConfirmComponent, config)
    dialog.afterClosed().subscribe(getConfirm => {
      if (getConfirm) {
        this.emitRemoveId.emit(id)
      }
    })

  }

  onEdit(todo: Itodo) {
    let editTodo: Itodo = {
      todoItem: todo.todoItem,
      todoId: todo.todoId
    }
    this.emitEditObj.emit(todo)

  }

}
