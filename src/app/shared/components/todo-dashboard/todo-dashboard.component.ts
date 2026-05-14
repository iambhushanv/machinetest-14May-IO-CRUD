import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/todo';
import { SnackBarService } from '../../service/snackBar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  editObj !: Itodo
  todoArr: Array<Itodo> = [
    {
      todoItem : 'Angular',
      todoId : '123'
    },
     {
      todoItem : 'TypeScript',
      todoId : '124'
    },
     {
      todoItem : 'JavaScript',
      todoId : '125'
    },
  ]
  constructor(
    private _matSnackBar: SnackBarService ) { }
  ngOnInit(): void {
  }

  getNewTodo(getTodo : Itodo){
    this.todoArr.unshift(getTodo)
    this._matSnackBar.openSnackBar(`The new Todo with Id ${getTodo.todoId} added successfully !!!`)
  }

  getRemoveId(id: string){
    let getIndex = this.todoArr.findIndex( t => t.todoId === id)
    this.todoArr.splice(getIndex, 1)
    this._matSnackBar.openSnackBar(`The todo with Id ${id} removed successfully !!!`)
  }

  getEditObj(todoObj: Itodo){
    this.editObj = todoObj
    
  }

  getUpdateObj(todo : Itodo){
    let getIndex = this.todoArr.findIndex( t => t.todoId === todo.todoId)
    this.todoArr[getIndex]= todo
    this._matSnackBar.openSnackBar(`The todo with Id ${todo.todoId} updated successfully !!!`)
  }

}
